import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import React, {useMemo, useState} from 'react';
import Button from './Button.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import InputField from './InputField.jsx';
import SearchField from './SearchField.jsx';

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

  const [addGamesToSeason, { isSubmitting }] = useMutation(ADD_GAMES_TO_SEASON_MUTATION, {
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
          <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={teamInstance?.team?.profilePicture} />
        )}
        <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
          {teamInstance?.team?.name ?? 'Name missing'}
        </div>
      </>
    )
  }

  return (
    <div className="rounded-lg bg-[rgba(139,139,139,0.2)] box-border p-5 w-full">
      <div className="flex justify-start overflow-visible flex-col h-full w-full py-0 px-2">
        <h1 className="font-semibold text-2xl m-0">Add game</h1>
        <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
        <div className="flex justify-center overflow-visible items-end">
          <div className="flex justify-center overflow-x-clip overflow-y-visible flex-col">
            <div className="text-base font-semibold my-2 mx-0">Home Team</div>
            <SearchField
              filterResults={filterTeamResults}
              getResultComponent={getTeamResultsComponent}
              label="Search teams..."
              loading={isSubmitting}
              onClick={(team) => setHomeTeam(team)}
              source={homeTeamSource}
            />
          </div>
          <div className="text-base font-semibold my-2 mx-6">Vs.</div>
          <div className="flex justify-center overflow-x-clip overflow-y-visible flex-col">
            <div className="text-base font-semibold my-2 mx-0">Away Team</div>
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
          <div className="text-base font-semibold my-2 mr-3 ml-0">At</div>
          <InputField
            onChange={setDate}
            loading={isSubmitting}
            width="100%"
            value={date}
            type="datetime-local"
          />
        </div>
        <div className="flex justify-center overflow-auto mt-3">
          <Button isDisabled={isSubmitting} label="Cancel" loading={isSubmitting} onClick={onCancel} />
          <Button isLoading={isSubmitting} label="Add Game" loading={isSubmitting} onClick={addGamesToSeason} />
        </div>
      </div>
    </div>
  )
}

export default AddGamesComponent;
