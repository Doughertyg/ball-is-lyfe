import React, {useState} from 'react';
import InputField from './InputField.jsx';
import Button from './Button.jsx';
import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';


const CREATE_STAT_METRIC_MUTATION = gql`
  mutation createStatUnit(
    $abbreviation: String!,
    $name: String!,
    $value: Int!,
  ) {
    createStatUnit(
      abbreviation: $abbreviation,
      name: $name,
      value: $value
    ) {
      id
      name
      __typename
    }
  }
`;

/**
 * Create Stat Metric Component
 * Component for creating a stat metric that will be used
 * to track a specific stat (e.x.: FGA)
 * 
 *  ___________________________________________________________
 *  ,---------------------------------------------------------,
 *  |   ,--------------------------.                          |
 *  |  |     Name...                |                         |
 *  |   `--------------------------`                          |
 *  |   ,----------------------------------.                  |
 *  |  |   Value...                        |
 *  |   '----------------------------------'                  |
 *  |                                                         |
 *  |              .--------.    .------------------.         |
 *  |              | Cancel |    | Create Metric    |         |
 *  |              '--------'    '------------------'         |
 *  `---------------------------------------------------------`
 */
const CreateStatMetricComponent = ({ className, onCancel, onComplete }) => {
  const [abbreviation, setAbbreviation] = useState('');
  const [name, setName] = useState('');
  const [value, setValue] = useState('');

  const [createStatMetric, {isSubmitting}] = useMutation(CREATE_STAT_METRIC_MUTATION, {
    onCompleted: (res) => {
      console.log('mutation completed!!! res: ', res);
      onComplete?.(res);
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2))
    },
    variables: {
      abbreviation,
      name,
      value: Number(value)
    }
  });

  return (
    <div className={`rounded-lg border border-[rgb(105,105,105)] bg-[rgba(139,139,139,0.2)] p-5 w-full ${className ?? ''}`}>
      <div className="flex justify-start overflow-visible flex-col h-full w-full py-0 px-2">
      <h1 className="font-semibold text-2xl m-0">Create Stat Metric</h1>
      <div className="text-xs font-light text-[#696969] overflow-hidden py-1 px-0">A Stat Metric is the most fundamental unit of a stat and meant purely for tracking/counting (FGA, Assists, etc.). All stats and operations will be built from your stat metrics.</div>
      <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
      <div className="text-base font-semibold mt-5 mb-2 mx-0">Name</div>
      <InputField errors={name === "" ? 'Name cannot be blank.' : null} loading={isSubmitting} name="name" onChange={(input) => setName(input)} placeholder="Stat Metric name..." width="100%" value={name} />
      <div className="text-base font-semibold mt-5 mb-2 mx-0">Abbreviation</div>
      <div className="text-xs font-light text-[#696969] overflow-hidden py-1 px-0">The abbreviation will be used to identify the stat metric in search, stat operation previews, and in the live stats mode.</div>
      <InputField errors={abbreviation === "" ? 'Abbreviation cannot be blank.' : null} loading={isSubmitting} maxLength={5} minLength={1} name="abbreviation" onChange={(input) => setAbbreviation(input)} placeholder="Stat Metric abbreviation..." width="100%" value={abbreviation} />
      <div className="text-base font-semibold mt-5 mb-2 mx-0">Value</div>
      <InputField errors={value === "" ? 'Value cannot be blank.' : null} loading={isSubmitting} name="value" onChange={(input) => setValue(input)} placeholder="Stat Metric value..." type="number" width="100%" value={value} />
      <div className="flex justify-center overflow-auto mt-5">
        <Button isDisabled={false} label="Cancel" loading={isSubmitting} onClick={onCancel} />
        <Button isLoading={false} label="Create Metric" loading={isSubmitting} onClick={createStatMetric} />
      </div>
      </div>
    </div>
  )
}

export default CreateStatMetricComponent;
