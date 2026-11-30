import gql from 'graphql-tag';
import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { ButtonTW } from './Button.jsx';
import CollapsibleSearchField from './CollapsibleSearchField.jsx';
import CompactDetailsCard from './CompactDetailsCard.jsx';
import CreateOperationComponent from './CreateOperationComponent.jsx';
import InputField from './InputField.jsx';
import { BodyText, DetailsText, Divider, PageHeader, SectionHeading } from './ui/index.js';

const FETCH_STAT_OPERATIONS = gql`
  query($seasonID: ID) {
    getStatOperations(seasonID: $seasonID) {
      expression
      id
      metricA {
        ... on StatUnit {
          name
        }
        ... on Operation {
          name
        }
      }
      metricB {
        ... on StatUnit {
          name
        }
        ... on Operation {
          name
        }
      }
      name
      operation
    }
  }
`;

const CREATE_STAT_MUTATION = gql`
  mutation createStat(
    $description: String,
    $isPerGame: Boolean!,
    $name: String!,
    $operation: ID!,
    $seasonID: ID!
  ) {
    createStat(
      description: $description,
      isPerGame: $isPerGame,
      name: $name,
      operation: $operation,
      seasonID: $seasonID
    ) {
      id
      name
    }
  }
`;

/**
 * Create Stat component for creating stats
 * Modeled after the CreateTeamComponent
 * (consider making singular component for this)
 * 
 *  ___________________________________________________________
 *  ,---------------------------------------------------------,
 *  |   ,--------------------------.                          |
 *  |  |     Name...                |                         |
 *  |   `--------------------------`                          |
 *  |   ,----------------------------------.                  |
 *  |  |   Add Operations...     | Create  |                  |
 *  |   '----------------------------------'                  |
 *  |   .-------------------,                                 |
 *  |  |  FGM + FGA      X  |                                 |
 *  |   `-------------------`                                 |
 *  |                                                         |
 *  |              .--------.    .-------------.              |
 *  |              | Cancel |    | Create Stat |              |
 *  |              '--------'    '-------------'              |
 *  `---------------------------------------------------------`
 */
const CreateStatComponent = ({ onCancel, onCompleted, seasonID }) => {
  const [description, setDescription] = useState('');
  const [name, setName] = useState("");
  const [operations, setOperations] = useState(null);
  const [createOperationExpanded, setCreateOperationExpanded] = useState(false);
  const [isPerGame, setIsPerGame] = useState(false);

  const { loading: loadingOperations, data, error } = useQuery(FETCH_STAT_OPERATIONS, {
    variables: {seasonID}
  });

  const [createStat, { loading: isSubmitting }] = useMutation(CREATE_STAT_MUTATION, {
    onCompleted: (res) => {
      console.log('mutation completed!!! res: ', res);
      onCompleted?.(res?.createStat);
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2))
    },
    variables: {
      description,
      name,
      operation: operations?.id,
      isPerGame,
      seasonID
    }
  });

  if (error != null) {
    // TODO: display user friendly error to user
    console.log('error: ', JSON.stringify(error, null, 2));
  }

  const onSubmit = () => {
    if (name === '' || operations == null) {
      // display error
      return;
    } else {
      createStat();
    }
  }

  const getCreateOperationButton = () => (
    <ButtonTW variant="outline" className="h-control rounded-l-none rounded-r-lg shadow-none" label="Create Operation" onClick={() => setCreateOperationExpanded(true)} />
  );
  
  const onCreateOperationCompleted = (res) => {
    if (res?.createStatOperation != null) {
      setOperations(res.createStatOperation);
    }

    setCreateOperationExpanded(false);
  }

  const getResultsComponent = entry => (
    <div className="flex justify-center overflow-auto items-start flex-col">
      <div className="flex justify-center overflow-auto items-center">
        <BodyText className="w-fit">
          {entry.name}
        </BodyText>
      </div>
      {entry.expression && (
        <DetailsText className="grow">
          {entry.expression}
        </DetailsText>
      )}
    </div>
  )

  return (
    <div className="rounded-card border border-line bg-surface-muted box-border p-5 sm:p-6 w-full">
      <div className="flex justify-start overflow-visible flex-col h-full w-full py-0 px-2">
        <PageHeader className="m-0">Create Stat</PageHeader>
        <DetailsText className="py-1 px-0">
          Stats are the result of an operation. An operation can be be composed of multiple child operations. E.x.: Field Goal Percentage: FGM / (FGM + FGA). 
          Stats are computed per player and per team for a season or game. If <div className="inline-block font-semibold">"per game"</div> is selected the stat is only computed for a season and is computed <div className="inline-block font-semibold">per game.</div>
        </DetailsText>
        <Divider />
        <SectionHeading className="mt-5 mb-2 mx-0">Name</SectionHeading>
        <InputField errors={name === "" ? 'Name cannot be blank.' : null} loading={false/* isSubmitting */} name="name" onChange={(input) => setName(input)} placeholder="Stat name..." width="100%" value={name} />
        <SectionHeading className="mt-5 mb-2 mx-0">Description</SectionHeading>
        <InputField loading={false/* isSubmitting */} name="description" maxLength={150} onChange={(input) => setDescription(input)} placeholder="Stat description..." width="100%" value={description} />
        <SectionHeading className="mt-5 mb-2 mx-0">Operations</SectionHeading>
        <CollapsibleSearchField
          filterResults={(entry, input) => entry?.name?.toLowerCase().includes(input.toLowerCase())}
          forceExpanded
          getResultComponent={getResultsComponent}
          getRightButton={getCreateOperationButton}
          label="Add Operations..."
          loading={loadingOperations}
          onClick={(operation) => setOperations(operation)}
          onClose={() => {}}
          source={data?.getStatOperations ?? []}
        />
        {createOperationExpanded && (
          <CreateOperationComponent className="mt-2" onCancel={() => setCreateOperationExpanded(false)} onCompleted={onCreateOperationCompleted} seasonID={seasonID} />
        )}
        {operations != null && (
          <CompactDetailsCard
            title={operations?.name ?? 'Operation name missing'}
            subTitle={`${operations?.metricA?.name ?? 'term 1'} ${operations?.operation} ${operations?.metricB?.name ?? 'term 2'}`}
          />
        )}
        <div className="flex justify-center overflow-auto items-center mt-5">
          <div className="shrink-0">
            <SectionHeading className="my-0 mr-1 ml-0">Per game?</SectionHeading>
          </div>
          <InputField name="stat-frequency" onChange={() => setIsPerGame(!isPerGame)} placeholder="Per game" type="checkbox" value={isPerGame} />
        </div>
        <DetailsText className="overflow-hidden pt-1 pb-0 px-0">This stat will be calculated <div className="inline-block font-semibold">per game</div> if the option above is selected. Note that some stats will not make sense on a per game basis (such as percentages).</DetailsText>
        <div className="flex justify-center overflow-auto mt-5 gap-2">
          <ButtonTW variant="outline" isDisabled={false} label="Cancel" onClick={onCancel} />
          <ButtonTW variant="primary" isLoading={false} label="Create Stat" onClick={onSubmit} />
        </div>
      </div>
    </div>
  );
}

export default CreateStatComponent;
