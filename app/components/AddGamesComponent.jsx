import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import React, {useMemo, useState} from 'react';
import { ButtonTW } from './Button.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import InputField from './InputField.jsx';
import SearchField from './SearchField.jsx';
import { Avatar, BodyText, Divider, PageHeader, SectionHeading } from './ui/index.js';

const ADD_GAMES_TO_SEASON_MUTATION = gql`
  mutation addGamesToSeason(
    $seasonID: ID!,
    $gamesToAdd: [GamesToAddInput!]
  ) {
    addGamesToSeason(
      seasonID: $seasonID,
      gamesToAdd: $gamesToAdd
    ) {
      name
      games {
        awayTeam {
          team {
            name
          }
        }
        awayScore
        date
        homeTeam {
          team {
            name
          }
        }
        homeScore
      }
    }
  }
`;

/**
 * collapsible component for adding games to a season
 * Multiple can be created and added at the same time.
 * 
 * ___________________________________________________________
 *  ,---------------------------------------------------------,
 *  |  ,---------------,    ,-----------------,     ,------,  |
 *  |  :   teamA       : vs :     teamB       : at: : :_:v :  |
 *  |  `---------------`    `-----------------`     `------`  |
 *  |                                                         |
 *  |             ,--------,   ,--------------,               |
 *  |             | Cancel |   |   Add game   |               |
 *  |             `--------`   `--------------`               |
 *  `---------------------------------------------------------`
 * 
 */
const AddGamesComponent = ({ onCancel, onComplete, seasonID, teamsSource }) => {
  const [homeTeam, setHomeTeam] = useState();
  const [awayTeam, setAwayTeam] = useState();
  const [date, setDate] = useState();

  const [addGamesToSeason, { loading: isSubmitting }] = useMutation(ADD_GAMES_TO_SEASON_MUTATION, {
    onCompleted: (res) => {
      console.log('successfully added game to season');
      onComplete?.(res);
    },
    onError: (error) => {
      console.log('Stringified error on mutation: ', JSON.stringify(error, null, 2));
    },
    variables: {
      seasonID,
      gamesToAdd: [{
        awayTeam: awayTeam?.id,
        date,
        homeTeam: homeTeam?.id
      }]
    }
  });

  const filterTeamResults = (teamInstance, input) => {
    return teamInstance?.team?.name?.includes(input);
  }

  const homeTeamSource = useMemo(() => {
    return teamsSource?.filter(team => team?.id !== awayTeam?.id);
  }, [teamsSource, awayTeam]);

  const awayTeamSource = useMemo(() => {
    return teamsSource?.filter(team => team?.id !== homeTeam?.id);
  }, [teamsSource, homeTeam]);

  const getTeamResultsComponent = (teamInstance) => {
    return (
      <>
        {teamInstance?.team?.profilePicture && (
          <Avatar src={teamInstance?.team?.profilePicture} />
        )}
        <BodyText className="w-fit">
          {teamInstance?.team?.name ?? 'Name missing'}
        </BodyText>
      </>
    )
  }

  return (
    <div className="rounded-card border border-line bg-surface-muted box-border p-5 sm:p-6 w-full">
      <div className="flex justify-start overflow-visible flex-col h-full w-full py-0 px-2">
        <PageHeader className="m-0">Add game</PageHeader>
        <Divider />
        <div className="flex justify-center overflow-visible items-end">
          <div className="flex justify-center overflow-x-clip overflow-y-visible flex-col">
            <SectionHeading className="my-2 mx-0">Home Team</SectionHeading>
            <SearchField
              filterResults={filterTeamResults}
              getResultComponent={getTeamResultsComponent}
              label="Search teams..."
              loading={isSubmitting}
              onClick={(team) => setHomeTeam(team)}
              source={homeTeamSource}
            />
          </div>
          <SectionHeading className="my-2 mx-6">Vs.</SectionHeading>
          <div className="flex justify-center overflow-x-clip overflow-y-visible flex-col">
            <SectionHeading className="my-2 mx-0">Away Team</SectionHeading>
            <SearchField
              filterResults={filterTeamResults}
              getResultComponent={getTeamResultsComponent}
              label="Search teams..."
              loading={isSubmitting}
              onClick={(team) => setAwayTeam(team)}
              source={awayTeamSource}
            />
          </div>
        </div>
        <div className="flex justify-between overflow-auto items-center">
          {homeTeam != null && (
            <CompactDetailsCard
              title={homeTeam?.team?.name ?? 'Team name missing'}
              onClose={() => setHomeTeam(null)} />
          )}
          {awayTeam != null && (
            <CompactDetailsCard
              title={awayTeam?.team?.name ?? 'Team name missing'}
              onClose={() => setAwayTeam(null)} />
          )}
        </div>
        <div className="flex justify-center overflow-auto items-center mt-5">
          <SectionHeading className="my-2 mr-3 ml-0">At</SectionHeading>
          <InputField
            onChange={setDate}
            loading={isSubmitting}
            width="100%"
            value={date}
            type="datetime-local"
          />
        </div>
        <div className="flex justify-center overflow-auto mt-3 gap-2">
          <ButtonTW variant="outline" isDisabled={isSubmitting} label="Cancel" onClick={onCancel} />
          <ButtonTW variant="primary" isLoading={isSubmitting} label="Add Game" onClick={addGamesToSeason} />
        </div>
      </div>
    </div>
  )
}

export default AddGamesComponent;
