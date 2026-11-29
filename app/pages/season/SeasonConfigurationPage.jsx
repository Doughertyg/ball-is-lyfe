import React, {useContext, useEffect, useMemo, useState} from 'react';
import Icon from '../../components/Icon.jsx';
import { AuthContext } from '../../context/auth';
import {useHistory} from 'react-router';
import gql from 'graphql-tag';
import { useMutation, useQuery } from '@apollo/client';
import dayjs from 'dayjs';
import LoadingSpinnerBack from '../../components/LoadingSpinnerBack.jsx';
import AddGamesComponent from '../../components/AddGamesComponent.jsx';
import BannerComponent from '../../components/BannerComponent.jsx';
import CollapsibleSearchField from '../../components/CollapsibleSearchField.jsx';
import Button from '../../components/Button.jsx';
import CreateEditTeamComponent from '../../components/CreateEditTeamComponent.jsx';
import AddPlayerSection from '../../components/AddPlayerSection.jsx';
import PlayerCard from '../../components/PlayerCard.jsx';
import Card from '../../components/Card.jsx';
import CompactDetailsCard from '../../components/CompactDetailsCard.jsx';
import SeasonStatsSection from '../../components/SeasonStatsSection.jsx';
import BadgeComponent from '../../components/BadgeComponent.jsx';
import SteppedConfirmationModal from '../../components/SteppedConfirmationModal.jsx';
import ConfigureGamesComponent from '../../components/ConfigureGamesComponent.jsx';

const SEASON_STATUS_LABELS = {
  CONFIGURATION: 'Configuration',
  CONFIRMED: 'Confirmed',
  INACTIVE: 'Inactive',
  ACTIVE: 'Active',
};

const ERROR_TYPES = {
  FATAL: 'FATAL',
  WARNING: 'WARNING'
}

const VALIDATION_ERRORS = {
  NO_PLAYERS_ADDED: onNext => ({
    text: 'Please add players to the season before continuing.',
    type: ERROR_TYPES.FATAL,
    nextLabel: 'Done',
    onNext,
    preventNext: true,
  }),
  NO_TEAMS_ADDED: onNext => ({
    text: 'No teams added to the season, please add at least one before continuing.',
    type: ERROR_TYPES.FATAL,
    nextLabel: 'Done',
    onNext,
    preventNext: true
  }),
  NO_CAPTAINS_ADDED: onNext => ({
    text: 'No captains added to the season, Do you want to continue?',
    type: ERROR_TYPES.WARNING
  }),
  NO_GAMES_ADDED: onNext => ({
    text: 'No games added, please add at least one game before continuing.',
    type: ERROR_TYPES.FATAL,
    nextLabel: 'Done',
    onNext,
    preventNext: true
  }),
  NO_GAME_CONFIGURATION: onNext => ({
    text: 'Season games not configured, please configure before continuing.',
    type: ERROR_TYPES.FATAL,
    nextLabel: 'Done',
    onNext,
    preventNext: true
  }),
  NO_STATS_ADDED: onNext => ({
    text: 'No stats added! Do you want to continue?',
    type: ERROR_TYPES.WARNING
  })
}

const FETCH_SEASON_QUERY = gql`
  query($seasonID: ID!, $userID: ID!) {
    getSeasonByID(seasonID: $seasonID, userID: $userID) {
      season {
        captains {
          id
          name
          email
          profilePicture
          username
        }
        name
        description
        league {
          _id
          name
        }
        players {
          id
          name
          email
          profilePicture
          username
        }
        seasonStart 
        seasonEnd
        status
        stats {
          __typename
        }
        teams {
          id
          captain {
            id
            email
            name
            profilePicture
            username
          }
          players {
            id
            email
            name
            profilePicture
            username
          }
          team {
            id
            name
          }
        }
        games {
          awayScore
          awayTeam {
            team {
              name
            }
          }
          date
          homeScore
          homeTeam {
            team {
              name
            }
          }
        }
        gameConfiguration {
          periods
          periodLength
          scoreStat {
            id
            name
            operation {
              expression
            }
          }
          winCondition
        }
      }
      isCaptain
      isLeagueAdmin
    }
    getTeams(seasonIDToExclude: $seasonID) {
      id
      name
      players {
        id
        email
        name
        profilePicture
        username
      }
      profilePicture
      seasonPlayers {
        id
        email
        name
        profilePicture
        username
      }
    }
  }
`;

const ADD_PLAYERS_MUTATION = gql`
  mutation addPlayersToSeason(
    $seasonID: ID!,
    $players: [ID!]
  ) {
    addPlayersToSeason(
      seasonID: $seasonID,
      players: $players
    ) {
      name
    }
  }
`;

const ADD_CAPTAINS_MUTATION = gql`
  mutation addCaptainsToSeason(
    $seasonID: ID!,
    $captains: [ID!]
  ) {
    addCaptainsToSeason(
      seasonID: $seasonID,
      captains: $captains
    ) {
      name
    }
  }
`;

const ADD_TEAMS_TO_SEASON_MUTATION = gql`
  mutation addTeamsToSeason($teamIDs: [ID], $seasonID: ID!) {
    addTeamsToSeason(teamIDs: $teamIDs, seasonID: $seasonID) {
      id
      name
      teams {
        captain {
          email
          name
          profilePicture
          username
        }
        players {
          id
          email
          name
          profilePicture
          username
        }
        team {
          name
        }
      }
    }
  }
`;

const CONFIRM_SEASON = gql`
  mutation confirmSeason($seasonID: ID!) {
    confirmSeason(seasonID: $seasonID) {
      id
      name
      status
    }
  }
`;

/**
 * Home page for configuring a season.
 * 
 *     |*************************************|
 *     | Season Name (i)                     |
 *     |   Season dates...                   |
 *     |                                     |
 *     | ;'````````'; ;'````````'; ;'````````|
 *     | :  recent  : :  games.. : :     ....|
 *     |  `'''''''''`  `'''''''''`  `''''''''|
 *     | ;'````````'; ;'````````'; ;'````````|
 *     | : upcoming : :  games.. : :     ....|
 *     |  `'''''''''`  `'''''''''`  `''''''''|
 *     |  Stat leaders                       |
 *     | :'`````````': :'`````````': :'``````|
 *     | | Stat      | | Stat      | | Stat  |
 *     | |  player 1 | |  player 1 | |  play |
 *     | |  player 2 | |  player 2 | |  playe|
 *     | |           | |           | |       |
 *     | `;_________;` `;_________;` `;______|
 *     |                                     |
 *     |  Standings                          |
 *     |   1. team...                        |
 *     |   2. team....                       |
 *     |   3. team.....                      |
 *     |                                     |
 *      `-----------------------------------"
 * 
 */
const SeasonConfigurationPage = ({match}) => {
  const [addGamesExpanded, setAddGamesExpanded] = useState(false);
  const [teamsToAdd, setTeamsToAdd] = useState({});
  const [playersToAdd, setPlayersToAdd] = useState({});
  const [captainsToAdd, setCaptainsToAdd] = useState({});
  const [createTeamExpanded, setCreateTeamExpanded] = useState(false);
  const [seasonTeams, setSeasonTeams] = useState([]);
  const [seasonGames, setSeasonGames] = useState([]);
  const [seasonStats, setSeasonStats] = useState([]);
  const [gameConfiguration, setGameConfiguration] = useState({});
  const [confirmMutationError, setConfirmMutationError] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);
  const [addCaptainsError, setAddCaptainsError] = useState(null);
  const [teamToEdit, setTeamToEdit] = useState(null);
  const { user } = useContext(AuthContext);
  const seasonID = match.params?.seasonID;
  const history = useHistory();

  const { loading, data: seasonData, error } = useQuery(FETCH_SEASON_QUERY, {
    variables: {seasonID, userID: user.id }
  });
  const isLeagueAdmin = seasonData?.getSeasonByID?.isLeagueAdmin ?? false;
  const isCaptain = seasonData?.getSeasonByID?.isCaptain ?? false;
  const leagueID = seasonData?.getSeasonByID?.season?.league?._id;

  if (error != null) {
    // TODO: display user friendly error to user
    console.log('error: ', JSON.stringify(error, null, 2));
  }  

  useEffect(() => {
    if (seasonData != null && seasonData?.getSeasonByID?.season?.teams != null) {
      setSeasonTeams(seasonData.getSeasonByID.season.teams);
    }
  }, [seasonData]);

  useEffect(() => {
    if (seasonData != null && seasonData?.getSeasonByID?.season?.stats != null) {
      setSeasonStats(seasonData.getSeasonByID.season.stats);
    }
  }, [seasonData]);

  useEffect(() => {
    if (seasonData != null && seasonData?.getSeasonByID?.season?.games != null) {
      setSeasonGames(seasonData?.getSeasonByID?.season?.games);
    }
  }, [seasonData]);

  useEffect(() => {
    if (seasonData != null && seasonData?.getSeasonByID?.season?.gameConfiguration != null) {
      setGameConfiguration(seasonData?.getSeasonByID?.season?.gameConfiguration);
    }
  }, [seasonData]);

  if (seasonID == null) {
    console.log('season ID null, redirecting home.');
    history.push('/');
  }

  const filterTeamSearchResults = (team, searchString) => {
    return team?.name?.toLowerCase().includes(searchString.toLowerCase());
  }

  const [confirmSeason, {isSubmitting: isConfirmingSeason}] = useMutation(CONFIRM_SEASON, {
    onCompleted: res => {
      location.reload();
    },
    onError: error => {
      console.log('Error confirming season. error: ', JSON.stringify(error, null, 2));
      setConfirmMutationError(error?.message ?? 'Error confirming season, please try again.');
    },
    variables: {
      seasonID
    }
  });

  const [addPlayersToSeason, {isSubmitting}] = useMutation(ADD_PLAYERS_MUTATION, {
    onCompleted: (res) => {
      console.log('mutation completed!!! res: ', res);
      location.reload();
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2))
    },
    variables: {
      seasonID,
      players: Object.keys(playersToAdd)
    }
  });

  const [addCaptainsToSeason, {isSubmitting: isSubmittingCaptains}] = useMutation(ADD_CAPTAINS_MUTATION, {
    onCompleted: (res) => {
      console.log('mutation completed!!! res: ', res);
      location.reload();
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2));
      setAddCaptainsError(error?.message ?? 'There was an error, please try again.');
    },
    variables: {
      seasonID,
      captains: Object.keys(captainsToAdd)
    }
  });

  const [addTeamsToSeason, {isSubmitting: isAddingTeamsToSeason}] = useMutation(ADD_TEAMS_TO_SEASON_MUTATION, {
    onCompleted: (res) => {
      console.log('Added teams to season. res: ', res);
      setSeasonTeams(res?.addTeamsToSeason?.teams ?? []);
      setTeamsToAdd({});
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2))
    },
    variables: {
      seasonID,
      teamIDs: Object.keys(teamsToAdd)
    }
  });

  const onSelectPlayers = (player) => {
    if (!playersToAdd[player.id]) {
      const newPlayersToAddMap = {...playersToAdd};
      newPlayersToAddMap[player.id] = player;
      setPlayersToAdd(newPlayersToAddMap);
    } else {
      const newPlayersToAddMap = {...playersToAdd};
      delete newPlayersToAddMap[player.id];
      setPlayersToAdd(newPlayersToAddMap);
      if (captainsToAdd[player.id]) {
        const newCaptainsToAdd = {...captainsToAdd};
        delete newCaptainsToAdd[player.id];
        setCaptainsToAdd(newCaptainsToAdd);
      }
    }
  }

  const onClickTeamEntry = (team) => {
    const teamsToAddMap = {...teamsToAdd};
    const teamToAdd = {...team};
    // only include the players that are in the season
    teamToAdd.players = teamToAdd.players.filter(player => {
      return seasonData.getSeasonByID?.season?.players?.map(seasonPlayer => seasonPlayer.id).includes(player.id);
    });

    if (teamsToAddMap[team.id]) {
      delete teamsToAddMap[team.id];
    } else {
      teamsToAddMap[team.id] = teamToAdd;
    }
    
    setTeamsToAdd(teamsToAddMap);
  }

  const getTeamResultsComponent = (team) => (
    <div className="flex justify-between overflow-auto items-center w-full">
      {team.profilePicture && (
        <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={team.profilePicture} />
      )}
      <div className="flex justify-center overflow-auto flex-col">
        <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
          {team.name}
        </div>
        {team?.seasonPlayers?.map((player, idx) => (
          <div className="text-xs font-light text-[#696969] overflow-auto grow my-0 mr-0 ml-1" key={idx}>
            {player.name ?? player.username ?? player.email}
          </div>)
        )}
      </div>
      {teamsToAdd[team.id] ? (
        <Icon icon="checkFilled" />
      ) :
      (
        <Icon icon="circle" />
      )}
    </div>
  );

  const getCreateTeamButton = () => (
    <Button
      borderRadius="0 8px 8px 0"
      boxShadow="none"
      height='46px'
      label="Create Team"
      margin="0"
      onClick={() => setCreateTeamExpanded(true)}
    />
  );

  const filterCaptainResults = (player, input) => {
    return player?.name?.includes(input) || player?.email?.includes(input) || player?.username?.includes(input);
  }

  const onSelectCaptains = (player) => {
    if (!captainsToAdd[player.id]) {
      const newCaptainsToAddMap = {...captainsToAdd};
      newCaptainsToAddMap[player.id] = player;
      setCaptainsToAdd(newCaptainsToAddMap);
    } else {
      const newCaptainsToAddMap = {...captainsToAdd};
      delete newCaptainsToAddMap[player.id];
      setCaptainsToAdd(newCaptainsToAddMap);
    }
  }

  const onCompleteCreateEditTeam = (newTeam) => {
    // update cache to update view
    if (newTeam != null) {
      setSeasonTeams([...seasonTeams.filter(team => team.id !== newTeam.id), {...newTeam}]);
    }
    // close create team modal
    setCreateTeamExpanded(false);
  }

  const nonCaptainPlayers = useMemo(() => {
    return seasonData?.getSeasonByID?.season?.players?.filter(player => {
      return !seasonData?.getSeasonByID?.season?.captains?.map(player => player.id).includes(player.id);
    }) ?? [];
  }, [seasonData?.getSeasonByID?.season?.captains, seasonData?.getSeasonByID?.season?.players]);

  const onAddGamesToSeason = (season) => {
    setAddGamesExpanded(false);
    if (season?.addGamesToSeason?.games != null) {
      setSeasonGames(season?.addGamesToSeason?.games);
    }
  }

  const addError = (errorObj, errorArray) => {
    const error = errorObj(() => setValidationErrors([]));
    if (error.type === ERROR_TYPES.FATAL) {
      errorArray.unshift(error);
    } else {
      errorArray.push(error);
    }
  }

  const validateInput = () => {
    // validate page input
    // prompt user when validations fail
    const validationErrors = [];
    if (gameConfiguration == null
      || gameConfiguration?.periods == null
      || gameConfiguration?.periodLength == null
      || gameConfiguration?.winCondition == null
      || gameConfiguration?.scoreStat == null) {
      addError(VALIDATION_ERRORS.NO_GAME_CONFIGURATION, validationErrors);
    }

    if (seasonGames.length === 0) {
      addError(VALIDATION_ERRORS.NO_GAMES_ADDED, validationErrors);
    }

    if (seasonTeams.length === 0) {
      addError(VALIDATION_ERRORS.NO_TEAMS_ADDED, validationErrors);
    }

    if (seasonData?.getSeasonByID?.season?.captains?.length === 0) {
      addError(VALIDATION_ERRORS.NO_CAPTAINS_ADDED, validationErrors);
    }

    if (seasonData?.getSeasonByID?.season?.players?.length === 0) {
      addError(VALIDATION_ERRORS.NO_PLAYERS_ADDED, validationErrors);
    }

    if (seasonStats.length === 0) {
      addError(VALIDATION_ERRORS.NO_STATS_ADDED, validationErrors);
    }

    setValidationErrors(validationErrors);
    return validationErrors;
  }

  const onSubmitConfirmSeason = () => {
    setConfirmMutationError(null);
    const errors = validateInput();

    if (errors.length === 0) {
      confirmSeason();
    }
  }

  const onCreateStat = (stat) => {
    const newStats = [...seasonStats];
    newStats.push(stat);
    setSeasonStats(newStats);
  }

  return (
    <div className="flex justify-start overflow-auto flex-col max-w-[800px] my-0 mx-auto py-0 px-3">
      {loading ? (
        <div className="flex justify-start overflow-hidden h-[45px] w-[800px]">
          <LoadingSpinnerBack />
        </div>
      ) : (
        <>
          <BannerComponent color="orange" title="Configure your season" subtitle="Only admins can configure a season" />
          <div className="flex justify-between overflow-auto">
            <div className="flex justify-center overflow-auto flex-col w-full">
              <div className="flex justify-between overflow-auto items-center w-full">
                <h1 className="font-semibold text-2xl mt-5 mb-2 mx-0">
                  {seasonData?.getSeasonByID?.season?.name ?? 'Season name missing'}
                </h1>
                <BadgeComponent label={SEASON_STATUS_LABELS[seasonData?.getSeasonByID?.season?.status]} status="DRAFT" />
              </div>
              <div className="text-xs font-light text-[#696969] overflow-auto pt-0 pb-1 px-0">
                <div className="text-base font-semibold m-0">{seasonData?.getSeasonByID?.season?.league?.name ?? 'League missing'}</div>
              </div>
              <div className="flex justify-start overflow-auto items-center">
                <div className="text-xs font-light text-[#696969] overflow-hidden">{
                  (dayjs(seasonData?.getSeasonByID?.season?.seasonStart).format('MMM YYYY') ?? 'Season start missing') + ' - ' + (dayjs(seasonData?.getSeasonByID?.season?.seasonEnd).format('MMM YYYY') ?? 'season end missing')
                }</div>
              </div>
            </div>
          </div>
          <br />
          <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-full">
            {seasonData?.getSeasonByID?.season?.description}
          </div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px] mb-3" />
          <div className="flex content-center justify-start overflow-visible items-center flex-wrap">
            <div className="text-base font-semibold my-5 mr-3 ml-0">Players</div>
            {isLeagueAdmin && leagueID && (
              <AddPlayerSection
                isCollapsible
                isSubmitting={isSubmitting}
                leagueID={leagueID}
                onClose={() => setPlayersToAdd({})}
                onSubmit={addPlayersToSeason}
                onSelectPlayer={onSelectPlayers}
                seasonID={seasonID}
                selectedPlayers={playersToAdd}
                submitLabel="Add players to season"/>)}
          </div>
          <div className="flex content-center justify-start overflow-auto flex-wrap">
          {seasonData?.getSeasonByID?.season?.players?.length > 0 ?
            seasonData.getSeasonByID?.season?.players.map((player, idx) => {
              return (
                <PlayerCard
                  email={player.email}
                  key={`players-${player.id}-${idx}`}
                  className="mr-2 mb-2"
                  name={player.name}
                  picture={player.profilePicture}
                  username={player.username}
                />
              )
            }) : (
              <div className="flex justify-start overflow-auto w-[800px]">
                <div className="text-xs font-light text-[#696969] overflow-auto">No players in season</div>
              </div>
            )
          }
          </div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
          <div className="flex content-center justify-start overflow-visible items-center flex-wrap">
            <div className="text-base font-semibold my-5 mr-3 ml-0">Captains</div>
            {isLeagueAdmin && leagueID && (
              <CollapsibleSearchField
                filterResults={filterCaptainResults}
                label="Search for players..."
                onClick={onSelectCaptains}
                onClose={() => setCaptainsToAdd({})}
                selected={captainsToAdd}
                source={Object.values(playersToAdd).concat(nonCaptainPlayers) ?? []}
              />)}
          </div>
          <div className="flex content-center justify-start overflow-visible flex-wrap shrink-0 w-full">
            {Object.values(captainsToAdd).map((player, idx) => (
                <div className="max-w-[400px] bg-white border border-black/10 rounded-lg p-4 shadow-[0_0_10px_rgba(0,0,0,0.07)] mt-1 mb-0 mr-1 ml-0" key={`captains-${player.id}-${idx}`}>
                  <div className="flex justify-between overflow-auto items-center">
                    {player.profilePicture && (
                      <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={player.profilePicture} />
                    )}
                    <div className="flex justify-center overflow-auto flex-col">
                      <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-full mb-1">
                        {player.name ?? player.username}
                      </div>
                      <div className="text-xs font-light text-[#696969] overflow-auto">{player.email}</div>
                    </div>
                    <Icon icon="close" onClick={() => onSelectCaptains(player)} />
                  </div>
                </div>
            ))}
          </div>
          {Object.keys(captainsToAdd).length > 0 && (
            <div className="flex justify-center overflow-auto items-center flex-col mt-2">
              {addCaptainsError && <BannerComponent backgroundColor="rgba(255, 0, 0, 0.2)" color="red" title={addCaptainsError} />}
              <div className="text-xs font-light text-[#696969] overflow-auto">Adding a captain that has not already been added as a player will add them as a player.</div>
              <div className="flex justify-center overflow-auto w-full my-3">
                <Button isDisabled={isSubmitting} label="Cancel" onClick={() => setCaptainsToAdd({})} />
                <Button isLoading={isSubmitting} label="Assign captains" onClick={() => addCaptainsToSeason()} />
              </div>
            </div>)}
          <div className="flex content-center justify-start overflow-auto flex-wrap">
            {seasonData?.getSeasonByID?.season?.captains?.length > 0 ?
              seasonData.getSeasonByID?.season?.captains.map((player, idx) => {
                return (
                  <PlayerCard
                    email={player.email}
                    key={`captains-added-${player.id}-${idx}`}
                    className="mr-2 mb-2"
                    name={player.name}
                    picture={player.profilePicture}
                    username={player.username}
                  />
                )
              }) : (
                <div className="flex justify-start overflow-auto w-[800px]">
                  <div className="text-xs font-light text-[#696969] overflow-auto">No captains assigned</div>
                </div>
              )
            }
          </div>
          <div className="w-full h-0 border-t border-black/10 my-[10px]" />
          <div className="flex justify-start overflow-visible items-center">
            <div className="text-base font-semibold my-5 mr-3 ml-0">Teams</div>
            {(isLeagueAdmin || isCaptain) && <CollapsibleSearchField
              filterResults={filterTeamSearchResults}
              getResultComponent={getTeamResultsComponent}
              getRightButton={getCreateTeamButton}
              label="Search teams..."
              loading={loading}
              onClick={onClickTeamEntry}
              onClose={() => setCreateTeamExpanded(false)}
              source={seasonData?.getTeams ?? []}
            />}
          </div>
          {createTeamExpanded && (
            <CreateEditTeamComponent
              defaultCaptain={isCaptain ? user : null}
              onCancel={() => setCreateTeamExpanded(false)}
              onComplete={onCompleteCreateEditTeam}
              seasonID={seasonID}/>
          )}
          {Object.keys(teamsToAdd).length > 0 && (
            <>
              <div className="flex content-center justify-start overflow-visible flex-wrap shrink-0 w-full">
                {Object.values(teamsToAdd).map((team, idx) => (
                  <CompactDetailsCard
                    key={idx}
                    title={team.name ?? 'Team name missing'}
                    details={team?.players?.map(player => player?.name ?? player?.username ?? player?.email)}
                    picture={team?.team?.profilePicture} 
                    onClose={() => onClickTeamEntry(team)} />
                ))}
              </div>
              <div className="flex justify-center overflow-auto items-center flex-col mt-2">
                <div className="text-xs font-light text-[#696969] overflow-auto">A team added to this season will only include players already in the season.</div>
                <div className="flex justify-center overflow-auto w-full mt-3">
                  <Button isDisabled={isAddingTeamsToSeason} label="Cancel" onClick={() => setTeamsToAdd({})} />
                  <Button isLoading={isAddingTeamsToSeason} label="Add teams to season" onClick={() => addTeamsToSeason()} />
                </div>
              </div>
            </>
          )}
          <div className="flex content-center justify-start overflow-auto flex-wrap">
            {seasonTeams.length > 0 && (
              seasonTeams.map((team, idx) => {
                const isTeamCaptain = team.captain?.id === user.id;
                const canEdit = isLeagueAdmin || isTeamCaptain || (team.captain == null && isCaptain);
                const playersObject = team.players?.reduce((acc, player) => {
                  acc[player.id] = player;
                  return acc;
                }, {});
                return teamToEdit === team.id ? (
                  <CreateEditTeamComponent
                    defaultCaptain={team.captain}
                    isEditing
                    key={`season-teams-${team.id}-${idx}`}
                    onCancel={() => setTeamToEdit(null)}
                    onComplete={newTeam => {
                      onCompleteCreateEditTeam(newTeam);
                      setTeamToEdit(null);
                    }}
                    seasonID={seasonID}
                    teamID={team.id}
                    teamName={team.team?.name}
                    teamPlayers={playersObject} />
                ) : (
                  <CompactDetailsCard
                    key={`season-teams-${team.id}-${idx}`}
                    onEdit={canEdit ? () => {setTeamToEdit(team.id)} : null}
                    title={team?.team?.name ?? 'team name missing'}
                    subTitle={team?.captain ? `Captain: ${team?.captain?.name ?? team?.captain?.username ?? team?.captain?.email ?? 'Captain name missing'}` : 'No captain assigned'}
                    details={team?.players?.map(player => player?.name ?? player?.username ?? player?.email)}
                    picture={team?.team?.profilePicture}
                  />
                )
              })
            )}
          </div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
          <div className="flex justify-start overflow-auto items-center">
            <div className="text-base font-semibold my-5 mr-3 ml-0">Games</div>
            {isLeagueAdmin && <Icon borderRadius="50%" icon="plus" onClick={() => setAddGamesExpanded(!addGamesExpanded)} />}
          </div>
          {addGamesExpanded && (
            <AddGamesComponent
              onCancel={() => setAddGamesExpanded(false)}
              onComplete={onAddGamesToSeason}
              seasonID={seasonID}
              teamsSource={seasonTeams}
            />)}
          <div className="flex content-center justify-start overflow-auto flex-wrap w-full">
            {seasonGames.length > 0 ?
              seasonGames.map((game, idx) => {
                const date = `${dayjs(game?.date).format('MMM DD')} at ${dayjs(game?.date).format('h:MM')}`;
                return (
                  <CompactDetailsCard
                    details={[
                      game?.homeTeam?.team?.name,
                      game?.awayTeam?.team?.name
                    ]}
                    picture={game?.homeTeam?.team?.profilePicture}
                    key={idx}
                    title={date}
                    onclose={() => {/* delete game */}}
                  />
                )
            }) : (
            <div className="flex justify-start overflow-auto w-[800px]">
              <div className="text-xs font-light text-[#696969] overflow-auto">No games added to season</div>
            </div>
            )}
          </div>
          <div className="w-full h-0 border-t border-black/10 my-[10px]" />
          <ConfigureGamesComponent
            configuration={gameConfiguration}
            onCompleted={(res) => setGameConfiguration(res?.gameConfiguration)}
            seasonID={seasonID}
            isLeagueAdmin={isLeagueAdmin}/>
          <div className="w-full h-0 border-t border-black/10 my-[10px]" />
          <SeasonStatsSection isAdmin={isLeagueAdmin} onCreateStat={onCreateStat} seasonID={seasonID} />
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
          {isLeagueAdmin && <><BannerComponent color="dimgrey" marginTop="10px" title="Confirming the season will move it from the Configuration status to Confirmed. Only a confirmed season can be launched and become active." />
          {confirmMutationError && <BannerComponent backgroundColor="rgba(255, 0, 0, 0.2)" color="red" title={confirmMutationError} />}
          <div className="flex justify-end overflow-auto mt-2">
            <Button isDisabled={isConfirmingSeason} label="Confirm season" margin="4px" marginTop="4px" onClick={onSubmitConfirmSeason} />
          </div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" /></>}
        </>
      )}
      {validationErrors.length > 0 ? (
        <SteppedConfirmationModal onCancel={() => setValidationErrors([])} onSubmit={confirmSeason} steps={validationErrors} />) : null}
    </div>
  );
}

export default SeasonConfigurationPage;
