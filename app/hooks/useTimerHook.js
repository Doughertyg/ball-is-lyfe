import { useCallback, useEffect, useRef, useState } from 'react';

const TICK_MS = 100;

/**
 * Hook for handling a countdown timer.
 * `timeRemaining` decrements by 1 every TICK_MS while running.
 * The interval is cleared on stop and on unmount.
 */
const useTimerHook = (initialValue) => {
  const intervalRef = useRef(null);
  const [timeRemaining, setTimeRemaining] = useState(initialValue);

  /**
   * Resume/start the timer
   */
  const startTimer = useCallback(() => {
    if (intervalRef.current == null) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(t => t - 1);
      }, TICK_MS);
    }
  }, []);

  /**
   * Stop the timer
   */
  const stopTimer = useCallback(() => {
    if (intervalRef.current != null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Never leave an interval running after the component unmounts.
  useEffect(() => stopTimer, [stopTimer]);

  return {
    setTime: setTimeRemaining,
    setTimeRemaining,
    startTimer,
    stopTimer,
    timeRemaining
  }
}

export default useTimerHook;
