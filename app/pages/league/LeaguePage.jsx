import React, {useContext, useEffect, useState} from 'react';
import Icon from '../../components/Icon.jsx';
import { AuthContext } from '../../context/auth';
import {useHistory} from 'react-router';
import gql from 'graphql-tag';
import { useMutation, useQuery } from '@apollo/client';
import Card from '../../components/Card.jsx';
import dayjs from 'dayjs';
import PlayerSearchField from '../../components/PlayerSearchField.jsx';
import PlayerCard from '../../components/PlayerCard.jsx';
import AddPlayerSection from '../../components/AddPlayerSection.jsx';
import CommonPageLayout from '../../components/layout/CommonPageLayout.jsx';
import { ButtonTW } from '../../components/Button.jsx';
import BackLink from '../../components/BackLink.jsx';

const FETCH_LEAGUE_QUERY = gql`
  query($leagueID: ID!, $userID: ID!) {
    getLeagueByID(leagueID: $leagueID, userID: $userID) {
      isAdmin
      isLeagueMember
      league {
        _id
        name
        description
        profilePicture
        seasons {
          id
          name
          description
          seasonEnd
          seasonStart
        }
        sport
        location
      }
    }
    getPlayersInLeague(leagueID: $leagueID) {
      email
      id
      name
      profilePicture
      username
    }
  }
`;

const ADD_PLAYERS_TO_LEAGUE_MUTATION = gql`
  mutation addPlayersToLeague(
    $leagueID: ID!,
    $playersToAdd: [ID!]
  ) {
    addPlayersToLeague(
      leagueID: $leagueID,
      playersToAdd: $playersToAdd
    ) {
      name
      _id
    }
  }
`;

/**
 * Home page for league. Logged in user sees stats, games, standings
 * 
 *     |*************************************|
 *     | League Name (i)                     |
 *     |   location - sport                  |
 *     |                                     |
 *     |  description of the league. short   |
 *     |  bio...                             |
 *     |  __________________________________ |
 *     | ;'````````'; ;'````````'; ;'````````|
 *     | :  recent  : : seasons..: :     ....|
 *     | |          | |          | |         |
 *     | |          | |          | |         |
 *     | |          | |          | |         |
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
const League = ({match}) => {
  const { user } = useContext(AuthContext);
  const leagueID = match.params?.leagueID;
  const history = useHistory();
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [selectedPlayers, setSelectedPlayers] = useState({});
  console.log('league page. id: ', leagueID);

  // Navigate in an effect, never during render.
  useEffect(() => {
    if (leagueID == null) {
      history.replace('/');
    }
  }, [leagueID, history]);

  const [addPlayersToLeague, { loading: isSubmitting }] = useMutation(ADD_PLAYERS_TO_LEAGUE_MUTATION, {
    onCompleted: (res) => {
      console.log('mutation completed!!! res: ', res);
      location.reload();
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2))
    },
    variables: {
      leagueID,
      playersToAdd: Object.keys(selectedPlayers)
    }
  })

  const { loading, data: leagueData, error} = useQuery(FETCH_LEAGUE_QUERY, {
    variables: {leagueID: leagueID, userID: user.id}
  });
  const isLeagueAdmin = leagueData?.getLeagueByID?.isAdmin;
  const isLeagueMemeber = leagueData?.getLeagueByID?.isLeagueMember;
  const league = leagueData?.getLeagueByID?.league;

  const onSelectPlayer = (player) => {
    if (!selectedPlayers[player.id]) {
      const newPlayersMap = {...selectedPlayers};
      newPlayersMap[player.id] = player;
      setSelectedPlayers(newPlayersMap);
    } else {
      const newPlayersMap = {...selectedPlayers};
      delete newPlayersMap[player.id];      
      setSelectedPlayers(newPlayersMap);
    }
  }

  const getSubTitleComponent = () => (
    <div className='flex'>
      <span className='italic'>{
        (leagueData?.getLeagueByID?.league?.location ?? 'League location missing') + ' - ' + (leagueData?.getLeagueByID?.league?.sport ?? 'League sport missing')
      }</span>
      <Icon
        icon="info"
        onClick={() => {console.log('league info open!'/* Open league info panel */);}}
      />
    </div>
  )

  const getJoinLeagueButton = () => (
    <ButtonTW
      label="Join league"
      onClick={() => {console.log('join league click')}}
      variant="primary"
    />
  )

  const getSeasonsContent = () => (
    (
      leagueData?.getLeagueByID?.league?.seasons.length > 0
    ) ? (
      leagueData?.getLeagueByID?.league?.seasons?.map((season, idx) => {
        const start = dayjs(season?.seasonStart).format('MMM YYYY');
        const end = dayjs(season?.seasonEnd).format('MMM YYYY');
        return (
          <Card
            body={season?.description}
            key={idx}
            subTitle={start + ' - ' + end}
            title={season?.name}
            onClick={() => {history.push(`/season/${season.id}`)}}
          />
        )
      })
    ) : (
      <div className='flex w-full items-center justify-center rounded-card border border-dashed border-line bg-surface-muted px-4 py-8 text-xs font-medium text-muted'>
        No seasons yet
      </div>
    )
  )

  const getPlayersContent = () => (
    (
      leagueData?.getPlayersInLeague?.length > 0
    ) ? (
      leagueData.getPlayersInLeague.map((player, idx) => {
        return (
          <div className='snap-start snap-always' key={player.id ?? idx}>
            <PlayerCard
              email={player.email}
              name={player.name}
              picture={player.profilePicture}
              username={player.username}
            />
          </div>
        )
      })
    ) : (
      <div className='flex w-full items-center justify-center rounded-card border border-dashed border-line bg-surface-muted px-4 py-8 text-xs font-medium text-muted'>
        No players in league
      </div>
    )
  )

  const getPageContent = () => ([
    {
      title: 'Seasons & Competitions',
      subTitle: 'Current standings, schedules and stats for every season',
      rightContent: isLeagueAdmin && (
        <ButtonTW variant="primary" label="+ Add season" onClick={() => history.push(`/league/${leagueID}/season/new`)} />
      ),
      content: getSeasonsContent()
    },
    {
      title: `Members (${leagueData?.getPlayersInLeague?.length ?? 0})`,
      subTitle: 'Players registered in this league',
      rightContent: isLeagueAdmin && (
        <AddPlayerSection
          excludeLeague
          isCollapsible
          isSubmitting={isSubmitting}
          leagueID={leagueID}
          onClose={() => setSelectedPlayers({})}
          onSubmit={addPlayersToLeague}
          onSelectPlayer={onSelectPlayer}
          selectedPlayers={selectedPlayers}
          submitLabel="Add players to league"
        />
      ),
      content: getPlayersContent()
    }
  ])

  return (
    <CommonPageLayout
      backLink={<BackLink to="/home">Back to all leagues</BackLink>}
      eyebrow={league && (
        <>
          {league.sport && <span className='chip bg-brand text-white shadow-brand'>{league.sport}</span>}
          {league.location && <span className='chip bg-white/10 text-slate-200 ring-1 ring-inset ring-white/15'>{league.location}</span>}
          {isLeagueAdmin && <span className='chip bg-amber-400/10 text-amber-300 ring-1 ring-inset ring-amber-400/30'>Admin</span>}
        </>
      )}
      title={league?.name ?? 'League name missing'}
      subTitle={league?.location ?? 'League location missing'}
      description={leagueData?.getLeagueByID?.league?.description}
      loading={loading || !leagueData?.getLeagueByID?.league?.name}
      rightContent={(isLeagueMemeber || isLeagueAdmin) && (
        <>
          {isLeagueMemeber && getJoinLeagueButton()}
          {isLeagueAdmin && (
            <ButtonTW label="+ Create season" onClick={() => history.push(`/league/${leagueID}/season/new`)} variant="flat" />
          )}
        </>
      )}
      content={getPageContent()}
    />
  )
}

export default League;
