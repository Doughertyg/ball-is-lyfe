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
import { ButtonTW } from './Button.jsx';
import Icon from './Icon.jsx';
import BannerComponent from './BannerComponent.jsx';
import { BodyText, DetailsText, Divider, PageHeader, SectionHeading } from './ui/index.js';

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

  const [configureSeason, { loading: isSubmitting }] = useMutation(CONFIGURE_SEASON_MUTATION, {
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
        <BodyText className="w-fit">
          {entry.name ?? entry.username ?? 'Name missing'}
        </BodyText>
        {entry.isPerGame && <SectionHeading className="my-0 mr-0 ml-1">
          <DetailsText>
            (Per game)
          </DetailsText>
        </SectionHeading>}
      </div>
      <DetailsText className="grow mt-1 mb-0 mx-0">
        {entry?.operation?.expression ?? JSON.stringify(entry.operation)}
      </DetailsText>
    </div>
  );

  if (error != null) {
    console.log('error querying stats:  ', error);
  }

  return (
    <>
      <div className="flex justify-start overflow-auto items-center mb-2">
        <SectionHeading>Game Configuration</SectionHeading>
        {isLeagueAdmin && <Icon borderRadius="50%" icon={configureGames ? "close" : "edit"} onClick={() => setConfigureGames(!configureGames)} />}
      </div>
      {configureGames && (
        <div className="rounded-card border border-line bg-surface-muted box-border p-5 sm:p-6 w-full">
          {mutationError && <BannerComponent type="error" title="There has been an error" subtitle={mutationError} marginTop="0" marginBottom="8px" />}
          <PageHeader className="mt-0 mb-2 mx-0">Configure Games</PageHeader>
          <Divider className="mt-0 mb-2.5" />
          <SectionHeading className="mt-0 mb-1 mx-0">Stat for complete team score</SectionHeading>
          <DetailsText className="mb-2">Select the stat for tabulating complete team score</DetailsText>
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
            <SectionHeading className="my-0 mr-2 ml-0">Win condition:</SectionHeading>
            <SimpleSelector grow={1} onClick={(entry) => setOperator(entry)} options={OPTIONS} value={operator?.name} />
          </div>
          <Divider className="mt-[7px] mb-2.5" />
          <SectionHeading className="mt-0 mb-1 mx-0">Periods</SectionHeading>
          <DetailsText className="mb-2">Set the number of periods in a game</DetailsText>
          <InputField isDisabled={isSubmitting} onChange={(e) => setPeriods(e)} type="number" value={periods} />
          <SectionHeading className="mt-2 mb-1 mx-0">Period length</SectionHeading>
          <DetailsText className="mb-2">Set the length of periods in minutes</DetailsText>
          <InputField isDisabled={isSubmitting} onChange={(e) => setPeriodLength(e)} type="number" value={periodLength} />
          <Divider className="my-2.5" />
          <div className="flex justify-center overflow-auto gap-2">
            <ButtonTW variant="outline" isDisabled={isSubmitting} label="Cancel" onClick={() => setConfigureGames(false)} />
            <ButtonTW variant="primary" isDisabled={scoreStat == null || isSubmitting} label="Submit" onClick={onSubmit} />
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
