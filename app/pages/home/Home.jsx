import React, { useContext, useEffect, useMemo } from 'react';
import { useLazyQuery } from '@apollo/client';
import { useHistory } from 'react-router';

import PostCard from '../../components/PostCard.jsx';
import Card from '../../components/Card.jsx';
import { AuthContext } from '../../context/auth';
import Icon from '../../components/Icon.jsx';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import LoadingSpinnerBack from '../../components/LoadingSpinnerBack.jsx';
import LoadingSpinnerSpin from '../../components/LoadingSpinnerSpin.jsx';
import LoadingSpinnerBounce from '../../components/LoadingSpinnerBounce.jsx';
import CollapsibleSearchField from '../../components/CollapsibleSearchField.jsx';
import Button from '../../components/Button.jsx';
import CommonPageLayout from '../../components/layout/CommonPageLayout.jsx';
import { FETCH_USER_LEAGUES_QUERY } from '../../../graphql/queries/leagueQueries.js';
import { FETCH_USER_SEASONS_QUERY } from '../../../graphql/queries/seasonQueries.js';
import { FETCH_USER_TEAMS_QUERY } from '../../../graphql/queries/teamQueries.js';
dayjs.extend(isBetween);

/**
 * 
 * @param props 
 * @returns
 * Home page for the logged in user. Shows recent games, user stats across all games/leagues 
 *   recent leagues and sport (and other) badges. Select league at top to navigate to league page
 * 
 *     ,~-----------------------------------~,
 *     | Home                                |
 *     |                                     |
 *     | Active seasons                      |
 *     | ;'````````'; ;'````````'; ;'````````|
 *     | :  season1 : : season2  : : season..|
 *     |  `'''''''''`  `'''''''''`  `''''''''|
 *     | Leagues (+)                         |
 *     | ;'````````'; ;'````````'; ;'````````|
 *     | : League1  : :  League2 : :  League3|
 *     |  `'''''''''`  `'''''''''`  `''''''''|
 *     |  Teams                              |
 *     | :'`````````': :'`````````': :'``````|
 *     | | Team1     | | Team2     | | Team3 |
 *     | |  player 1 | |  player 1 | |  play |
 *     | |  player 2 | |  player 2 | |  playe|
 *     | |           | |           | |       |
 *     | `;_________;` `;_________;` `;______|
 *     |                                     |
 *     |  Stats                              |
 *     |   per season, lifetime, highest     |
 *     |   1. stat/standing (tbd)            |
 *     |   2. stat/standing (tbd)            |
 *     |   3. stat/standing (tbd)            |
 *     |                                     |
 *      `-----------------------------------"
 */
function Home(props) {
  const { accessToken, user } = useContext(AuthContext);
  const history = useHistory();

  const [fetchLeagues, { data: leagueData, loading: loadingLeagues, error: leagueError }] = useLazyQuery(FETCH_USER_LEAGUES_QUERY);
  const [fetchSeasons, { data: seasonData, loading: loadingSeasons, error: seasonError }] = useLazyQuery(FETCH_USER_SEASONS_QUERY);
  const [fetchTeams, { data: teamData, loading: loadingTeams, error: teamError }] = useLazyQuery(FETCH_USER_TEAMS_QUERY);

  useEffect(() => {
    if (user?.id) {
      fetchLeagues({ variables: { userID: user.id } });
      fetchSeasons({ variables: { userID: user.id } });
      fetchTeams({ variables: { userID: user.id } });
    }
  }, [user?.id]);
  
  const activeSeasons = useMemo(() => {
    return seasonData?.getSeasonsByUser?.filter(season => {
      return dayjs().isBetween(season.seasonStart, season.seasonEnd);
    }) ?? [];
  }, [seasonData]);

  const pastSeasons = useMemo(() => {
    return seasonData?.getSeasonsByUser?.filter(season => {
      return !dayjs().isBetween(season.seasonStart, season.seasonEnd) &&
      dayjs().isAfter(season.seasonEnd);
    }) ?? [];
  }, [seasonData]);

  const futureSeasons = useMemo(() => {
    return seasonData?.getSeasonsByUser?.filter(season => {
      return !dayjs().isBetween(season.seasonStart, season.seasonEnd) &&
      dayjs().isBefore(season.seasonStart);
    }) ?? [];
  }, [seasonData]);

  if (seasonError) {
    console.log('error:  ', JSON.stringify(seasonError, null, 2))
  }

  const filterLeagueSearchResults = (league, searchString) => {
    return league?.name?.includes(searchString) ||
      league?.description?.includes(searchString) ||
      league?.location?.includes(searchString) ||
      league?.sport?.includes(searchString);
  }

  const onClickLeagueEntry = (league) => {
    history.push(`/league/${league._id}`);
  }

  const getLeagueResultsComponent = (league) => (
    <>
      {league.profilePicture && (
        <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={league.profilePicture} />
      )}
      <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
        {league.name}
      </div>
      <div className="text-xs font-light text-[#696969] overflow-auto grow my-0 mr-0 ml-1 cursor-pointer hover:text-[#008080]" onClick={() => onClickLeagueEntry(league)}>
        {`${league.location} - ${league.sport}`}
      </div>
    </>
  );

  const getRightButton = () => (
    <Button
      borderRadius="0 8px 8px 0"
      boxShadow="none"
      height='46px'
      label="Create League"
      margin="0"
      onClick={() => history.push('/league/new')}
    />
  )

  const getSeasonsContent = () => (
    (
      loadingSeasons
    ) ? (
      <div className="flex justify-start overflow-auto h-[45px] w-[800px]">
        <LoadingSpinnerBack />
      </div>
    ) : (
      activeSeasons?.length > 0 ?
      activeSeasons?.map((season, idx) => {
        return (
          <Card
            body={season.description}
            bodyTitle={season?.league?.name?.toUpperCase()}
            bodySubTitle={`(${season?.league?.sport})`}
            key={season.id ?? idx}
            className="mr-2 mb-2"
            onClick={() => history.push(`/season/${season.id}`)}
            subTitle={`${dayjs(season.seasonStart).format('MMM YYYY')} - ${dayjs(season.seasonEnd).format('MMM YYYY')}`}
            title={season.name}
          />
        )
      }) : (
        <div className="flex justify-start overflow-auto w-[800px]">
          <div className="text-xs font-light text-[#696969] overflow-auto">No active seasons</div>
        </div>
      )
    )
  )

  const getLeaguesContent = () => (
    loadingLeagues ? (
      <div className="flex justify-start overflow-auto h-[45px] w-[800px]">
        <LoadingSpinnerSpin />
      </div>
    ) : (
      leagueData?.getLeaguesByUser?.length > 0 ?
        leagueData?.getLeaguesByUser?.map((league, idx) => {
          return (
            <Card
              body={league.description ?? ''}
              onClick={() => history.push(`/league/${league._id}`)}
              subTitle={`${league.location} - ${league.sport}`}
              title={league.name}
              margin="0 8px 8px 0"
              key={league._id ?? idx}
            />
          )
        }) : (
          <div className="flex justify-start overflow-auto w-[800px]">
            <div className="text-xs font-light text-[#696969] overflow-auto">No Leagues</div>
          </div>
        )
    )
  )

  const getPastSeasonsContent = () => (
    loadingSeasons ? 
      (
        <div className="flex justify-start overflow-auto h-[45px] w-[800px]">
          <LoadingSpinnerBounce />
        </div>
      ) :
      pastSeasons?.length > 0 ?
      pastSeasons?.map((season, idx) => {
        return (
          <Card
            body={season.description}
            bodyTitle={season?.league?.name?.toUpperCase()}
            bodySubTitle={`(${season?.league?.sport})`}
            key={season.id ?? idx}
            className="mr-2 mb-2"
            onClick={() => history.push(`/season/${season.id}`)}
            subTitle={`${dayjs(season.seasonStart).format('MMM YYYY')} - ${dayjs(season.seasonEnd).format('MMM YYYY')}`}
            title={season.name}
          />
        )
      }) :
      <div className="flex justify-start overflow-auto w-[800px]">
        <div className="text-xs font-light text-[#696969] overflow-auto">No past seasons</div>
      </div>
  )

  const getUpcomingSeasonsContent = () => (
    loadingSeasons ? 
      (
        <div className="flex justify-start overflow-auto h-[45px] w-[800px]">
          <LoadingSpinnerSpin />
        </div>
      ) :
      futureSeasons?.length > 0 ?
      futureSeasons?.map((season, idx) => {
        return (
          <Card
            body={season.description}
            bodyTitle={season?.league?.name?.toUpperCase()}
            bodySubTitle={`(${season?.league?.sport})`}
            key={season.id ?? idx}
            className="mr-2 mb-2"
            onClick={() => history.push(`/season/${season.id}`)}
            subTitle={`${dayjs(season.seasonStart).format('MMM YYYY')} - ${dayjs(season.seasonEnd).format('MMM YYYY')}`}
            title={season.name}
          />
        )
      }) :
      <div className="flex justify-start overflow-auto w-[800px]">
        <div className="text-xs font-light text-[#696969] overflow-auto">No upcoming seasons</div>
      </div>
  )

  const getTeamsContent = () => (
    loadingTeams ? 
      (
        <div className="flex justify-start overflow-auto h-[45px] w-[800px]">
          <LoadingSpinnerSpin />
        </div>
      ) :
      teamData?.getTeamsByUser?.length > 0 ?
        teamData?.getTeamsByUser.map((post, idx) => {
          return (
            <PostCard key={post.id ?? idx} post={post} link={() => props.history.push(`/posts/${post.id}`)} />
          )
        }) :
        <div className="flex justify-start overflow-auto w-[800px]">
          <div className="text-xs font-light text-[#696969] overflow-auto">No teams</div>
        </div>
  )

  const getContent = () => (
    [
      {
        title: 'Active seasons',
        content: getSeasonsContent()
      },
      {
        title: 'Leagues',
        rightContent: (
          <CollapsibleSearchField
            filterResults={filterLeagueSearchResults}
            getResultComponent={getLeagueResultsComponent}
            getRightButton={getRightButton}
            label="Search leagues..."
            loading={loadingLeagues}
            onClick={onClickLeagueEntry}
            source={leagueData?.getLeagues ?? []}
          />
        ),
        content: getLeaguesContent()
      },
      {
        title: 'Past seasons',
        content: getPastSeasonsContent()
      },
      {
        title: 'Upcoming season',
        content: getUpcomingSeasonsContent()
      },
      {
        title: 'Teams',
        content: getTeamsContent(),
        rightContent: (
          <Icon borderRadius="50%" icon="plus" onClick={() => {console.log('add Team!');}} />
        )
      }
    ]
  )
  
  return (
    <CommonPageLayout content={getContent()} />
  )
};

export default Home;
