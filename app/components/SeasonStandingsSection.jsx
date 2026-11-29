import React from 'react';
import CompactDetailsCard from '../../components/CompactDetailsCard.jsx';

/**
 * Season standings section
 * - display team standings
 *  ,-------------------------------,
 * |  Standings                     |
 * |  1. Sacramento Kings           |
 * |  2. Golden State Warriors      |
 * |  3. ...                        |
 * |                                |
 * '--------------------------------'
 */
const SeasonStandingsSection = ({ teams }) => {

  return (
    <div className="flex justify-start overflow-auto flex-col">
      <div className="text-base font-semibold my-5 mr-3 ml-0">Standings</div>
      {teams.map((team, idx) => (
        <CompactDetailsCard key={idx} title={team.name} subTitle={team.captain?.name} />
      ))}
    </div>
  )
}

export default SeasonStandingsSection;
