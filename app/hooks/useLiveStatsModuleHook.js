import { useEffect, useRef, useState } from 'react';
import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';
import useTimerHook from './useTimerHook';

const MUTATION_MIN_INTERVAL = 1000;

const STATS_MUTATION_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  FAILED: 'FAILED'
}

const ADD_STAT_UNIT_RECORD = gql`
  mutation addStatUnitRecord(
    $seasonID: ID!,
    $statUnitID: ID!,
    $gameID: ID!,
    $playerID: ID!,
    $timeCode: Int!
  ) {
    addStatUnitRecord(
      seasonID: $seasonID,
      statUnitID: $statUnitID,
      gameID: $gameID,
      playerID: $playerID,
      timeCode: $timeCode
    ) {
      id
      __typename
    }
  }
`;

const getRecordKey = ({ timeCode, statUnit, player }) => `${timeCode}${statUnit}${player}`;

const readGameObject = (gameID) => {
  try {
    return JSON.parse(localStorage.getItem(gameID)) ?? {};
  } catch (err) {
    console.error('Error loading game from localStorage: ', err);
    return {};
  }
};

const writeGameObject = (gameID, gameObject) => {
  try {
    localStorage.setItem(gameID, JSON.stringify(gameObject));
  } catch (err) {
    console.error('Error saving game to localStorage: ', err);
  }
};

/**
 * Hook for managing the LiveStatModule
 *
 * - add statUnitRecords first to a queue
 * - add statUnitRecords to localStorage (for backup)
 * - call mutation to create statUnitRecords in queue
 * - calculate stats live
 *
 * in localStorage store the game info:
 *
 * gameID: {
 *    statUnits: { [key]: statUnitRecord },          // master list, never pruned
 *    statUnitsToSubmit: { [key]: statUnitRecord },  // pending, removed on success
 *    timeRemaining
 *  }
 */
const useLiveStatsModuleHook = (gameID = 'gameIDMissing', periodLength, seasonID) => {
  const [queue, setQueue] = useState([]);
  const { setTimeRemaining, startTimer, stopTimer, timeRemaining } = useTimerHook(periodLength);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [canSubmit, setCanSubmit] = useState(true);
  const [stats, setStats] = useState({});
  const throttleRef = useRef(null);

  // No onError/onCompleted: with onError set, Apollo resolves the promise
  // instead of rejecting it, which would hide failures from the queue below.
  const [createStatUnitRecord] = useMutation(ADD_STAT_UNIT_RECORD);

  const setRecordStatus = (record, status) => {
    setStats(current => ({
      ...current,
      [getRecordKey(record)]: { status, stat: record }
    }));
  };

  const removeFromPending = (record) => {
    const gameObject = readGameObject(gameID);
    if (gameObject.statUnitsToSubmit) {
      delete gameObject.statUnitsToSubmit[getRecordKey(record)];
    }
    writeGameObject(gameID, gameObject);
  };

  const addToStorage = (record) => {
    const gameObject = readGameObject(gameID);
    const key = getRecordKey(record);
    gameObject.statUnits = { ...gameObject.statUnits, [key]: record };
    gameObject.statUnitsToSubmit = { ...gameObject.statUnitsToSubmit, [key]: record };
    gameObject.timeRemaining = record.timeCode;
    writeGameObject(gameID, gameObject);
  };

  /**
   * Returns a job for the queue that submits one record. On failure the job
   * re-queues itself; either way it always clears isSubmitting so the queue
   * keeps moving.
   */
  const makeSubmitJob = (record) => {
    const job = () => {
      setIsSubmitting(true);
      createStatUnitRecord({
        variables: {
          gameID: record.game,
          playerID: record.player,
          seasonID: record.season,
          statUnitID: record.statUnit,
          timeCode: record.timeCode
        }
      })
        .then(() => {
          setRecordStatus(record, STATS_MUTATION_STATUS.CONFIRMED);
          removeFromPending(record);
        })
        .catch(() => {
          setRecordStatus(record, STATS_MUTATION_STATUS.FAILED);
          setQueue(current => [...current, job]);
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    };
    return job;
  };

  // If game info is already saved in local storage, restore the pending queue.
  useEffect(() => {
    const gameObject = readGameObject(gameID);
    const pending = Object.values(gameObject.statUnitsToSubmit ?? {});

    if (pending.length > 0
        || Object.keys(gameObject.statUnits ?? {}).length > 0
        || gameObject.timeRemaining > 0) {
      setQueue(pending.map(makeSubmitJob));
      setTimeRemaining(time => gameObject.timeRemaining ?? time);
    } else {
      writeGameObject(gameID, {});
    }
  // Restore once per game.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameID]);

  /**
   * Drives the queue: when idle, not throttled and work is waiting, take the
   * first job and run it. canSubmit throttles jobs to one per
   * MUTATION_MIN_INTERVAL.
   */
  useEffect(() => {
    if (queue.length > 0 && !isSubmitting && canSubmit) {
      const [next, ...rest] = queue;
      setQueue(rest);
      setCanSubmit(false);
      throttleRef.current = window.setTimeout(() => {
        setCanSubmit(true);
      }, MUTATION_MIN_INTERVAL);
      next();
    }
  }, [queue, isSubmitting, canSubmit]);

  // Clear the throttle timeout on unmount.
  useEffect(() => () => {
    if (throttleRef.current != null) {
      clearTimeout(throttleRef.current);
    }
  }, []);

  /**
   * add statUnitRecord
   *  - save the record to localStorage
   *  - add the record to the queue to be submitted
   */
  const addStatUnitRecord = (playerID, statUnitID) => {
    const record = {
      statUnit: statUnitID,
      game: gameID,
      player: playerID,
      season: seasonID,
      timeCode: timeRemaining
    };

    setRecordStatus(record, STATS_MUTATION_STATUS.PENDING);
    addToStorage(record);
    setQueue(current => [...current, makeSubmitJob(record)]);
  };

  return {
    addStatUnitRecord,
    startTimer,
    stats,
    stopTimer,
    timeRemaining
  }
}

export default useLiveStatsModuleHook;
