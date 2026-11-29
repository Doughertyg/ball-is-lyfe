import React, { useEffect, useState } from 'react';
import gql from 'graphql-tag';
import CollapsibleSearchField from './CollapsibleSearchField.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import CreateStatComponent from './CreateStatComponent.jsx';
import InputField from './InputField.jsx';
import SearchField from './SearchField.jsx';
import SimpleSelector from './SimpleSelector.jsx';
import { useMutation, useQuery } from '@apollo/client';
import { concatAST } from 'graphql';
import Button from './Button.jsx';
import Icon from './Icon.jsx';
import BannerComponent from './BannerComponent.jsx';

const OPTIONS = [
  {
    name: 'Greater than',
    description: 'The team with a greater score wins',
    value: 'GREATER'
  }, {
    name: 'Less than',
    description: 'The team with a lower score wins',
    value: 'LESSER'
  }
];

const getWinConditionLabel = (option) => {
  if (option == null) {
    return null;
  }

  return option === 'GREATER' ? OPTIONS[0].name : OPTIONS[1].name;
}

const SEASON_STATS_QUERY = gql`
  query($seasonID: ID!) {
    getStats(seasonID: $seasonID) {
      description
      id
      isPerGame
      name
      operation {
        expression
      }
    }
  }
`;

const CONFIGURE_SEASON_MUTATION = gql`
  mutation configureSeason(
    $periods: Int!,
    $periodLength: Int!,
    $scoreStat: ID!,
    $seasonID: ID!,
    $winCondition: WinConditionEnum!
  ) {
    configureSeason(
      input: {
        periods: $periods,
        periodLength: $periodLength,
        scoreStat: $scoreStat,
        seasonID: $seasonID,
        winCondition: $winCondition
      }
    ) {
      id
      name
      gameConfiguration {
        periods
        periodLength
        scoreStat {
          id
          name
        }
        winCondition
      }
    }
  }
`;

/**
 * Component for configuring games during season configuration
 * 
 * ,---------------------------------------------------------,
 * :  Configure Games                                        |
 * :  Points Stat                                            |
 * :    Stat for tabulating complete team points             |
 * :  ,-----------------------------,                        |
 * :  :  Search for stat   | Create :                        |
 * :  '-----------------------------'                        |
 * :  Win condition: { Greater than } v                      |
 * :           ,------------,   ,-------------,              |
 * :           :   Cancel   :   :  Configure  :              |
 * :           '------------'   '-------------'              |
 * '---------------------------------------------------------'
 * 
 * configuration shape: {
 *   periods
 *   periodLength
 *   scoreStat {
 *     name
 *     operation {
 *       expression
 *     }
 *   }
 *   winCondition
 * }
 * 
 */
const ConfigureGamesComponent = ({ configuration, isLeagueAdmin, onCompleted, seasonID }) => {
  const [operator, setOperator] = useState( configuration?.winCondition === 'GREATER' ? OPTIONS[0] : OPTIONS[1]);
  const [scoreStat, setScoreStat] = useState(configuration?.scoreStat != null ? {name: configuration?.scoreStat?.name} : undefined);
  const [periods, setPeriods] = useState(configuration?.periods ?? 0);
  const [periodLength, setPeriodLength] = useState(configuration?.periodLength ?? 0);
  const [configureGames, setConfigureGames] = useState(false);
  const [mutationError, setMutationError] = useState(null);
  const { loading, data, error } = useQuery(SEASON_STATS_QUERY, {
    variables: { seasonID }
  });

  useEffect(() => {
    setPeriods(configuration?.periods);
    setPeriodLength(configuration?.periodLength);
    setScoreStat(configuration?.scoreStat);
    setOperator(configuration?.winCondition === 'GREATER' ? OPTIONS[0] : OPTIONS[1]);
  }, [configuration?.periods, configuration?.periodLength, configuration?.scoreStat, configuration?.winCondition])

  const [configureSeason, {isSubmitting}] = useMutation(CONFIGURE_SEASON_MUTATION, {
    onCompleted: res => {
      setConfigureGames(false);
      setScoreStat(null);
      setPeriods(0);
      setPeriodLength(0);
      onCompleted?.(res?.configureSeason);
    },
    onError: error => {
      setMutationError(error?.clientErrors?.[0]?.message ?? error?.message ?? 'There was an error processing your request. Please try again.');
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2));
    }
  });

  const onSubmit = () => {
    if (scoreStat != null) {
      setMutationError(null);
      configureSeason({
        variables: {
          periods: Number(periods),
          periodLength: Number(periodLength),
          scoreStat: scoreStat?.id,
          winCondition: operator?.value,
          seasonID,
        }
      });
    }
  }

  const filterStatsResults = (entry, input) => {
    return entry?.name?.toLowerCase().includes(input);
  }

  const configurationDetails = [
    `Score stat: ${configuration?.scoreStat?.name ?? 'Not set'}`,
    `Win condition: ${getWinConditionLabel(configuration?.winCondition) ?? 'Not set'}`,
    `Periods: ${configuration?.periods ?? 'Not set'}`,
    `Period length: ${configuration?.periodLength != null ? configuration?.periodLength + ' min.' : 'Not set'}`
  ];

  const getResultsComponent = (entry) => (
    <div className="flex justify-center overflow-auto flex-col">
      <div className="flex justify-start overflow-auto items-center">
        <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
          {entry.name ?? entry.username ?? 'Name missing'}
        </div>
        {entry.isPerGame && <div className="text-base font-semibold my-0 mr-0 ml-1">
          <div className="text-xs font-light text-[#696969] overflow-auto">
            (Per game)
          </div>
        </div>}
      </div>
      <div className="text-xs font-light text-[#696969] overflow-auto grow mt-1 mb-0 mx-0">
        {entry?.operation?.expression ?? JSON.stringify(entry.operation)}
      </div>
    </div>
  );

  if (error != null) {
    console.log('error querying stats:  ', error);
  }

  return (
    <>
      <div className="flex justify-start overflow-auto items-center mb-2">
        <div className="text-base font-semibold m-0">Game Configuration</div>
        {isLeagueAdmin && <Icon borderRadius="50%" icon={configureGames ? "close" : "edit"} onClick={() => setConfigureGames(!configureGames)} />}
      </div>
      {configureGames && (
        <div className="rounded-lg bg-[rgba(139,139,139,0.2)] box-border p-5 w-full">
          {mutationError && <BannerComponent backgroundColor="rgba(255, 0, 0, 0.2)" color="red" title="There has been an error" subtitle={mutationError} marginTop="0" marginBottom="8px" />}
          <h1 className="font-semibold text-2xl mt-0 mb-2 mx-0">Configure Games</h1>
          <div className="w-full h-0 border-t border-black/10 mt-0 mb-[10px]" />
          <div className="text-base font-semibold mt-0 mb-1 mx-0">Stat for complete team score</div>
          <div className="text-xs font-light text-[#696969] overflow-auto mb-2">Select the stat for tabulating complete team score</div>
          <SearchField
            filterResults={filterStatsResults}
            getResultComponent={getResultsComponent}
            isDisabled={isSubmitting} 
            label="Search for stats..."
            loading={loading}
            onClick={(stat) => setScoreStat(stat)}
            source={data?.getStats ?? []}
          />
          <div className="flex content-center justify-start overflow-auto flex-wrap">
            {scoreStat != null && 
              <CompactDetailsCard
                details={scoreStat.isPerGame ? ['Per game'] : null}
                subTitle={scoreStat.operation?.expression}
                title={scoreStat.name}
                onClose={() => setScoreStat(null)}
              />
            }
          </div>
          <div className="flex justify-start overflow-visible mt-2">
            <div className="text-base font-semibold my-0 mr-2 ml-0">Win condition:</div>
            <SimpleSelector grow={1} onClick={(entry) => setOperator(entry)} options={OPTIONS} value={operator?.name} />
          </div>
          <div className="w-full h-0 border-t border-black/10 mt-[7px] mb-[10px]" />
          <div className="text-base font-semibold mt-0 mb-1 mx-0">Periods</div>
          <div className="text-xs font-light text-[#696969] overflow-auto mb-2">Set the number of periods in a game</div>
          <InputField isDisabled={isSubmitting} onChange={(e) => setPeriods(e)} type="number" value={periods} />
          <div className="text-base font-semibold mt-2 mb-1 mx-0">Period length</div>
          <div className="text-xs font-light text-[#696969] overflow-auto mb-2">Set the length of periods in minutes</div>
          <InputField isDisabled={isSubmitting} onChange={(e) => setPeriodLength(e)} type="number" value={periodLength} />
          <div className="w-full h-0 border-t border-black/10 my-[10px]" />
          <div className="flex justify-center overflow-auto">
            <Button isDisabled={isSubmitting} label="Cancel" onClick={() => setConfigureGames(false)} />
            <Button isDisabled={scoreStat == null || isSubmitting} label="Submit" onClick={onSubmit} />
          </div>
        </div>
      )}
      {!configureGames && (
        <CompactDetailsCard title="Configuration" details={configurationDetails} />
      )}
    </>
  )
}

export default ConfigureGamesComponent;
