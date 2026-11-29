import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';
import React, { useEffect, useState } from 'react';
import BannerComponent from './BannerComponent.jsx';
import { ButtonTW } from './Button.jsx';
import CollapsibleSearchField from './CollapsibleSearchField.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import CreateOperationComponent from './CreateOperationComponent.jsx';
import CreateSimpleStatComponent from './CreateSimpleStatComponent.jsx';
import CreateStatComponent from './CreateStatComponent.jsx';
import SimpleSelector from './SimpleSelector.jsx';
import { Avatar, Divider, SectionHeading } from './ui/index.js';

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
    <ButtonTW variant="outline" className="h-control rounded-l-none rounded-r-lg shadow-none" label="Create Stat" onClick={() => setCreateStatExpanded(true)} />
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
        <SectionHeading className="my-5 mr-3 ml-0 text-lg">Stats</SectionHeading>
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
          <SectionHeading className="my-5 mr-3 ml-0">Stats to add</SectionHeading>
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
          <Divider />
      </>)}
      {stats && stats.length > 0 && (
        <>
          <SectionHeading className="mt-6 mb-4 mr-3 ml-0 text-lg">Stat Leaders</SectionHeading>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
          {stats.map((stat, idx) => {
            // TODO: replace placeholder leaders with stat records
            const leader = { name: 'Graham Dougherty', value: '46.4%', picture: null };
            const others = [['Shez', '43%'], ['Mikey', '42%'], ['Tim', '40%']];
            return (
              <div className="overflow-hidden rounded-card border border-line bg-white shadow-card" key={idx}>
                <div className="flex items-start justify-between border-b border-line bg-surface-muted px-5 py-4">
                  <div>
                    <div className="eyebrow text-brand">Season stat</div>
                    <SectionHeading className="mt-0.5">{stat?.name ?? 'Stat name missing'}</SectionHeading>
                  </div>
                  {stat?.operation?.expression && (
                    <span className="chip max-w-[45%] truncate bg-brand-soft normal-case tracking-normal text-brand">{stat.operation.expression}</span>
                  )}
                </div>
                <div className="flex items-center gap-3 px-5 py-4">
                  <div className="relative">
                    {leader.picture ? (
                      <Avatar className="m-0 h-12 w-12 rounded-xl ring-brand" src={leader.picture} />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-violet-500 font-bold text-white">
                        {leader.name.slice(0, 1)}
                      </div>
                    )}
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white ring-2 ring-white">1</span>
                  </div>
                  <div className="flex-1 font-semibold text-ink">{leader.name}</div>
                  <div className="font-display text-2xl font-extrabold text-brand">{leader.value}</div>
                </div>
                <ol className="divide-y divide-line border-t border-line">
                  {others.map(([name, value], rank) => (
                    <li className="flex items-center gap-3 px-5 py-2.5 text-sm" key={name}>
                      <span className="w-4 text-xs font-semibold text-muted">{rank + 2}</span>
                      <span className="flex-1 font-medium text-slate-700">{name}</span>
                      <span className="font-bold text-ink">{value}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
          </div>
        </>
       )}
    </>
  )
}

export default SeasonStatsSection;
