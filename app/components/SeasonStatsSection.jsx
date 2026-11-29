import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';
import React, { useEffect, useState } from 'react';
import BannerComponent from './BannerComponent.jsx';
import Button from './Button.jsx';
import CollapsibleSearchField from './CollapsibleSearchField.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import CreateOperationComponent from './CreateOperationComponent.jsx';
import CreateSimpleStatComponent from './CreateSimpleStatComponent.jsx';
import CreateStatComponent from './CreateStatComponent.jsx';
import SimpleSelector from './SimpleSelector.jsx';

const STAT_TYPES = {
  SIMPLE_STAT:
  {
    name: 'Simple Stat',
    value: 'SIMPLE_STAT'
  },
  COMPOUND_STAT:
  {
    name: 'Compound Stat',
    value: 'COMPOUND_STAT'
  }
};

const SEASON_STATS_QUERY = gql`
  query($seasonID: ID!) {
    getStats(seasonID: $seasonID) {
      id
      name
      operation {
        expression
      }
    }
  }
`;

/**
 * Component for rendering the stats section on the season page
 * Player stats for the seasom
 * ------------------------------------------------
 * Field Goal Percentage    Assists
 * ,-------------------,    ,-----------------,
 * |      ,''''',      |    |                 |
 * |      :     :      |    |
 * |       \   /       |    |
 * |       /   \       |    |
 * |  Steph Curry #30  |    |
 * |  - Klay Thompson  |
 * |  - Graham Doughert|
 * |  - Randall Stevens|
 * '-------------------'
 */
const SeasonStatsSection = ({ seasonID, isAdmin }) => {
  const [statsToAdd, setStatsToAdd] = useState({});
  const [stats, setStats] = useState([]);
  const [createStatExpanded, setCreateStatExpanded] = useState(false);
  const [createStatType, setCreateStatType] = useState(STAT_TYPES.SIMPLE_STAT.value);
  const { loading, data: seasonStats, error } = useQuery(SEASON_STATS_QUERY, {
    variables: { seasonID }
  });

  useEffect(() => {
    if (seasonStats != null) {
      setStats(seasonStats?.getStats ?? []);
    }
  }, [seasonStats])

  if (error != null) {
    // TODO: display user friendly error to user
    console.log('error: ', JSON.stringify(error, null, 2));
  }

  const filterStatsResults = (entry, input) => {
    return entry?.name?.toLowerCase()?.includes(input);
  }

  const onSelectStat = (stat) => {
    const newStatsToAdd = {...statsToAdd};
    if (newStatsToAdd[stat.id]) {
      delete newStatsToAdd[stat.id];
    } else {
      newStatsToAdd[stat.id] = stat;
    }
    setStatsToAdd(newStatsToAdd);
  }

  const getCreateStatButton = () => (
    <Button
      borderRadius="0 8px 8px 0"
      boxShadow="none"
      height='46px'
      label="Create Stat"
      margin="0"
      onClick={() => setCreateStatExpanded(true)}
    />
  );

  const onCreateStat = (stat) => {
    setCreateStatExpanded(false);
    const newStats = [...stats];
    newStats.push(stat);
    setStats(newStats);
  }

  return (
    <>
      {isAdmin && (<div className="flex content-center justify-start overflow-visible items-center flex-wrap">
        <div className="text-base font-semibold my-5 mr-3 ml-0">Stats</div>
        {seasonID && (
          <CollapsibleSearchField
            filterResults={filterStatsResults}
            getRightButton={getCreateStatButton}
            label="Search for stats..."
            loading={loading}
            onClick={onSelectStat}
            onClose={() => setStatsToAdd({})}
            selected={statsToAdd}
            source={stats ?? []}
          />)}
      </div>)}
      {createStatExpanded && (
        <CreateStatComponent onCancel={() => setCreateStatExpanded(false)} onCompleted={onCreateStat} seasonID={seasonID} />
      )}
      <div className="flex content-center justify-start overflow-auto flex-wrap">
        {stats != null && stats.length > 0 && isAdmin && (
          stats.map((seasonStat, idx) => (
            <CompactDetailsCard
              key={idx}
              title={seasonStat.name}
              subTitle={seasonStat.operation.expression}
            />
          ))
        )}
      </div>
      {Object.keys(statsToAdd).length > 0 && (
        <>
          <div className="text-base font-semibold my-5 mr-3 ml-0">Stats to add</div>
          <div className="flex content-center justify-start overflow-auto flex-wrap">
            {Object.values(statsToAdd).map((stat, idx) => (
              <CompactDetailsCard
                key={idx}
                onClose={() => {
                  const newStatsToAdd = {...statsToAdd};
                  delete newStatsToAdd[stat.id];
                  setStatsToAdd(newStatsToAdd);
                }}
                title={stat.name}
                subTitle={stat?.operation?.expression}
              />
            ))}
          </div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
      </>)}
      {stats && stats.length > 0 && (
        <>
          <div className="text-base font-semibold mt-5 mb-3 mr-3 ml-0">Stat Leaders</div>
          <div className="flex content-center justify-start overflow-auto flex-wrap">
          {stats.map((stat, idx) => (
            <div className="flex justify-center overflow-auto flex-col pt-4 pb-0 pr-4 pl-0" key={idx}>
              <div className="text-base font-semibold mt-0 mb-2 mx-0">{stat?.name ?? 'Stat name missing'}</div>
              <CompactDetailsCard
                details={/* other stat leaders. query on stat or stat records */ ['Shez - 43%', 'Mikey - 42%', 'Tim - 40%']}
                picture={/* stat leader picture url */null}
                title={/* stat leader name. query on stat or stat records */ 'Graham Dougherty'}
                subTitle="46.4%"
              />
            </div>
          ))}
          </div>
        </>
       )}
    </>
  )
}

export default SeasonStatsSection;
