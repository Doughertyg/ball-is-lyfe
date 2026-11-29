import React from 'react';
import CompactDetailsCard from '../../components/CompactDetailsCard.jsx';
import { SectionHeading } from './ui/index.js';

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
      <SectionHeading className="my-5 mr-3 ml-0">Standings</SectionHeading>
      {teams.map((team, idx) => (
        <CompactDetailsCard key={idx} title={team.name} subTitle={team.captain?.name} />
      ))}
    </div>
  )
}

export default SeasonStandingsSection;
