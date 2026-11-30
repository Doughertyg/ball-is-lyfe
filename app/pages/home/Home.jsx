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
import { ButtonTW } from '../../components/Button.jsx';
import CommonPageLayout from '../../components/layout/CommonPageLayout.jsx';
import { FETCH_USER_LEAGUES_QUERY } from '../../../graphql/queries/leagueQueries.js';
import { FETCH_USER_SEASONS_QUERY } from '../../../graphql/queries/seasonQueries.js';
import { FETCH_USER_TEAMS_QUERY } from '../../../graphql/queries/teamQueries.js';
import { Avatar, BodyText, DetailsText } from '../../components/ui/index.js';
import StatTile from '../../components/StatTile.jsx';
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
// Defined at module scope: a component declared inside another component's
// body is a new type on every render, so React unmounts and remounts it.
const EmptyState = ({ children }) => (
  <div className="flex w-full items-center justify-center rounded-card border border-dashed border-line bg-surface-muted px-4 py-8">
    <DetailsText>{children}</DetailsText>
  </div>
);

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
        <Avatar src={league.profilePicture} />
      )}
      <BodyText className="w-fit">
        {league.name}
      </BodyText>
      <DetailsText className="grow my-0 mr-0 ml-1" onClick={() => onClickLeagueEntry(league)}>
        {`${league.location} - ${league.sport}`}
      </DetailsText>
    </>
  );

  const getRightButton = () => (
    <ButtonTW variant="outline" className="h-control rounded-l-none rounded-r-lg shadow-none" label="Create League" onClick={() => history.push('/league/new')} />
  )

  const getSeasonsContent = () => (
    (
      loadingSeasons
    ) ? (
      <div className="flex h-row w-full items-center justify-start">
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
            
            onClick={() => history.push(`/season/${season.id}`)}
            subTitle={`${dayjs(season.seasonStart).format('MMM YYYY')} - ${dayjs(season.seasonEnd).format('MMM YYYY')}`}
            title={season.name}
          />
        )
      }) : (
        <EmptyState>No active seasons</EmptyState>
      )
    )
  )

  const getLeaguesContent = () => (
    loadingLeagues ? (
      <div className="flex h-row w-full items-center justify-start">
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
              
              key={league._id ?? idx}
            />
          )
        }) : (
          <EmptyState>No Leagues</EmptyState>
        )
    )
  )

  const getPastSeasonsContent = () => (
    loadingSeasons ? 
      (
        <div className="flex h-row w-full items-center justify-start">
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
            
            onClick={() => history.push(`/season/${season.id}`)}
            subTitle={`${dayjs(season.seasonStart).format('MMM YYYY')} - ${dayjs(season.seasonEnd).format('MMM YYYY')}`}
            title={season.name}
          />
        )
      }) :
      <EmptyState>No past seasons</EmptyState>
  )

  const getUpcomingSeasonsContent = () => (
    loadingSeasons ? 
      (
        <div className="flex h-row w-full items-center justify-start">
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
            
            onClick={() => history.push(`/season/${season.id}`)}
            subTitle={`${dayjs(season.seasonStart).format('MMM YYYY')} - ${dayjs(season.seasonEnd).format('MMM YYYY')}`}
            title={season.name}
          />
        )
      }) :
      <EmptyState>No upcoming seasons</EmptyState>
  )

  const getTeamsContent = () => (
    loadingTeams ? 
      (
        <div className="flex h-row w-full items-center justify-start">
          <LoadingSpinnerSpin />
        </div>
      ) :
      teamData?.getTeamsByUser?.length > 0 ?
        teamData?.getTeamsByUser.map((post, idx) => {
          return (
            <PostCard key={post.id ?? idx} post={post} link={() => props.history.push(`/posts/${post.id}`)} />
          )
        }) :
        <EmptyState>No teams</EmptyState>
  )

  const getHeader = () => (
    <section className="relative overflow-hidden rounded-hero border border-line bg-white p-6 shadow-card sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <div className="relative">
        <span className="chip bg-brand-soft text-brand">Rec League Nation · RLN</span>
        <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          {`Welcome back${user?.name ? `, ${user.name.split(' ')[0]}` : ''}`}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Follow your active seasons, jump into your leagues and keep up with your teams.
        </p>
        <div className="mt-6">
          <ButtonTW variant="primary" label="+ Create league" onClick={() => history.push('/league/new')} />
        </div>
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatTile label="Active leagues" loading={loadingLeagues} value={leagueData?.getLeaguesByUser?.length ?? 0} />
          <StatTile accent="blue" label="Active seasons" loading={loadingSeasons} value={activeSeasons.length} />
          <StatTile accent="slate" label="Teams" loading={loadingTeams} value={teamData?.getTeamsByUser?.length ?? 0} />
        </div>
      </div>
    </section>
  );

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
        title: 'Upcoming seasons',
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
    <CommonPageLayout header={getHeader()} content={getContent()} />
  )
};

export default Home;
