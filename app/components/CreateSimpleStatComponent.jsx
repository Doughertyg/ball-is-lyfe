import { useQuery } from '@apollo/client';
import gql from 'graphql-tag';
import React, {useState} from 'react';
import Button from './Button.jsx';
import CollapsibleSearchField from './CollapsibleSearchField.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import CreateStatMetricComponent from './CreateStatMetricComponent.jsx';
import InputField from './InputField.jsx';

const FETCH_STAT_METRICS_OPERATIONS = gql`
  query($seasonID: ID) {
    getStatUnits(seasonID: $seasonID) {
      id
      name
      value
      __typename
    }
  }
`;

/**
 * Create simple stat component for creating 'simple' tabulated stats
 * These stats are just sum of the stat unit over a season or game or per game
 * 
 * ___________________________________________________________
 *  ,---------------------------------------------------------,
 *  |   ,--------------------------.                          |
 *  |  |     Name...                |                         |
 *  |   `--------------------------`                          |
 *  |   ,----------------------------------.                  |
 *  |  |   Add Stat Unit...      | Create  |                  |
 *  |   '----------------------------------'                  |
 *  |   .-------------------,                                 |
 *  |  |  FGA            X  |                                 |
 *  |   `-------------------`                                 |
 *  |  .------------------,                                   |
 *  |  |  Per Game    [_] |                                   |
 *  |  |  Total       [_] |                                   |
 *  |  '------------------'                                   |
 *  |                                                         |
 *  |              .--------.    .-------------.              |
 *  |              | Cancel |    | Create Stat |              |
 *  |              '--------'    '-------------'              |
 *  `---------------------------------------------------------`
 * 
 */
const CreateSimpleStatComponent = ({ onCancel, onCompleted, seasonID }) => {
  const [name, setName] = useState('');
  const [metric, setMetric] = useState();
  const [isPerGame, setIsPerGame] = useState(false);
  const [createStatMetricExpanded, setCreateMetricExpanded] = useState(false);

  const { loading, data, error } = useQuery(FETCH_STAT_METRICS_OPERATIONS, {
    variables: {seasonID}
  });

  if (error != null) {
    // TODO: display user friendly error to user
    console.log('error fetching stat units: ', JSON.stringify(error, null, 2));
  }

  const getCreateMetricButton = () => (
    <Button
      borderRadius="0 8px 8px 0"
      boxShadow="none"
      height='46px'
      label="Create Metric / Operation"
      margin="0"
      onClick={() => setCreateMetricExpanded(true)}
    />
  );

  const onSubmit = () => {
    // submit mutation
  }

  return (
    <div className="rounded-lg bg-[rgba(139,139,139,0.2)] box-border p-5 w-full">
      <div className="flex justify-start overflow-visible flex-col h-full w-full py-0 px-2">
        <h1 className="font-semibold text-2xl m-0">Create Simple Stat</h1>
        <div className="text-xs font-light text-[#696969] overflow-auto py-1 px-0">
          Simple stats simply tabulate a player or team's totals for a given stat metric (FGA, Points, etc)
          over either a season or a game or <div className="inline-block font-semibold">per</div> games. To create a simple stat that tracks stats per
          game, select the <div className="inline-block font-semibold">"per game"</div> option.
        </div>
        <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
        <div className="text-base font-semibold mt-5 mb-2 mx-0">Name</div>
        <InputField errors={name === "" ? 'Name cannot be blank.' : null} loading={false/* isSubmitting */} name="name" onChange={(input) => setName(input)} placeholder="Stat name..." width="100%" value={name} />
        <div className="text-base font-semibold mt-5 mb-2 mx-0">Stat Metric</div>
        <CollapsibleSearchField
          filterResults={(entry, input) => entry?.name?.toLowerCase().includes(input.toLowerCase())}
          forceExpanded
          getRightButton={getCreateMetricButton}
          label="Add metric"
          loading={loading}
          onClick={(statMetric) => setMetric(statMetric)}
          onClose={() => {}}
          source={data?.getStatUnits ?? []}
        />
        {createStatMetricExpanded && (
          <CreateStatMetricComponent className="mt-1" onCancel={() => setCreateMetricExpanded(false)} onComplete={() => {/* do something */}} />
        )}
        {metric != null && (
          <CompactDetailsCard
            title={metric?.name ?? 'metric name missing'}
          />
        )}
        <div className="flex justify-center overflow-auto items-center mt-5">
          <div className="shrink-0">
            <div className="text-base font-semibold my-0 mr-1 ml-0">Per game?</div>
          </div>
          <InputField name="stat-frequency" onChange={() => setIsPerGame(!isPerGame)} placeholder="Per game" type="checkbox" value={isPerGame} />
        </div>
        <div className="text-xs font-light text-[#696969] overflow-hidden pt-1 pb-0 px-0">This stat will be calculated <div className="inline-block font-semibold">per game</div> if the option above is selected. Otherwise the stat will simply show totals.</div>
        <div className="flex justify-center overflow-auto mt-5">
          <Button isDisabled={false} label="Cancel" loading={false /* isSubmitting */} onClick={onCancel} />
          <Button isLoading={false} label="Create Simple Stat" loading={false /* isSubmitting */} onClick={onSubmit} />
        </div>
      </div>
    </div>
  )
}

export default CreateSimpleStatComponent;
