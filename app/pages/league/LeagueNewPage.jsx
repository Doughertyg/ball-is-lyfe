import React from 'react';
import InputField from '../../components/InputField.jsx';
import {useState} from 'react';
import useNewLeagueFormHook from '../../hooks/useNewLeagueFormHook';
import {useHistory} from 'react-router';
import { useMutation } from '@apollo/client';
import gql from 'graphql-tag';
import { ButtonTW } from '../../components/Button.jsx';
import AddPlayerSection from '../../components/AddPlayerSection.jsx';
import PlayerSearchField from '../../components/PlayerSearchField.jsx';
import { Divider, PageHeader, SectionHeading } from '../../components/ui/index.js';

const CREATE_LEAGUE = gql`
  mutation createLeague(
    $name: String!
    $description: String!
    $location: String!
    $sport: String!
    $profilePicture: String!
    $players: [ID]
    $bannerPicture: String!
  ) {
    createLeague(
      leagueInput: {
        name: $name
        description: $description
        location: $location
        sport: $sport
        players: $players
        profilePicture: $profilePicture
        bannerPicture: $bannerPicture
      }
    ) {
      _id
      name
      description
      sport
      createdAt
    }
  }
`;

/**
 * Create league page for creating a new league
 * 
 *     ,~-----------------------------------~,
 *     | New League                          |
 *     |                                     |
 *     | Name :```````````````````````````:  |
 *     | Bio  :```````````````````````````:  |
 *     | Sport :``````````````````````````:  |
 *     |        ``````````````````````````   |
 *     | Location :```````````````````````:  |
 *     |           ```````````````````````   |
 *     | Photo :``````````````````````````:  |
 *     |        ``````````````````````````   |
 *     | Banner Photo: :```````````````````: |
 *     |                ```````````````````  |
 *     | Players (+)                         |
 *     | :'`````````': :'`````````': :'``````|
 *     | |   ,---,   | |           | |       |
 *     | |  | *  *|  | |           | |       |
 *     | |   \   /   | |           | |       |
 *     | |   Player  | |  Player   | |  Playe|
 *     | `;_________;` `;_________;` `;______|
 *     |                                     |
 *     |                                     |
 *     |                                     |
 *      `-----------------------------------"
 */
export default function LeagueNewPage() {
  const [errors, setErrors] = useState({});
  const history = useHistory();

  const {inputs, setters, validate} = useNewLeagueFormHook();
  const { players } = inputs;
  const { setPlayers } = setters;

  const [createLeague, { loading }] = useMutation(CREATE_LEAGUE, {
    onCompleted: (res) => {
      history.push(`/home`);
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2));
      const graphQLErrors = error.message ? {error: error.message} : error?.graphQLErrors[0]?.extensions?.exception?.errors ?? {'graphQLError': 'Server error has ocurred, please try again'};
      setErrors({...errors, ...graphQLErrors});
    },
    update(proxy, { data: { newLeague: userData }}) {
      console.log('results: ', userData);
    }
  })

  const onSubmit = () => {
    const errors = validate();
    setErrors(errors);
    

    if (Object.keys(errors).length === 0) {
      const input = {
        variables: {
          name: inputs.name,
          description: inputs.description,
          location: inputs.location,
          sport: inputs.sport,
          players: Object.keys(players) ?? [],
          profilePicture: inputs.profilePicture ?? '',
          bannerPicture: inputs.bannerPicture ?? '',
        }
      };
      createLeague(input);
    }
  }

  const onSelectPlayer = (player) => {
    if (!players[player.id]) {
      const newPlayersMap = {...players};
      newPlayersMap[player.id] = player;
      setPlayers(newPlayersMap);
    } else {
      const newPlayersMap = {...players};
      delete newPlayersMap[player.id];      
      setPlayers(newPlayersMap);
    }
  }
  
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col px-4 py-6 sm:py-10">
      <div className="mb-6">
        <span className="chip bg-brand-soft text-brand">Create</span>
        <PageHeader className="mb-1 mt-3 text-3xl sm:text-4xl">New League</PageHeader>
        <p className="text-sm text-muted">Set up a league for any sport, then invite players and create seasons.</p>
      </div>
      <div className="flex flex-col rounded-hero border border-line bg-white p-6 shadow-card sm:p-8 [&>*:first-child]:mt-0">
        <SectionHeading className="mt-5 mb-2 mx-0 text-sm">Name</SectionHeading>
        <InputField errors={errors.name ?? null} onChange={setters.setName} width="100%" value={inputs.name} />
        <SectionHeading className="mt-5 mb-2 mx-0 text-sm">Description</SectionHeading>
        <InputField errors={errors.description ?? null} onChange={setters.setDescription} width="100%" value={inputs.description} />
        <SectionHeading className="mt-5 mb-2 mx-0 text-sm">Sport</SectionHeading>
        <InputField errors={errors.sport ?? null} onChange={setters.setSport} width="100%" value={inputs.sport} />
        <SectionHeading className="mt-5 mb-2 mx-0 text-sm">Location</SectionHeading>
        <InputField errors={errors.location ?? null} onChange={setters.setLocation} width="100%" value={inputs.location} />
        <SectionHeading className="mt-5 mb-2 mx-0 text-sm">Players</SectionHeading>
        <AddPlayerSection
          isSubmitting={loading}
          onClose={() => setPlayers({})}
          onSelectPlayer={onSelectPlayer}
          selectedPlayers={players}/>
        <Divider className="mt-8" />
        <div className="flex justify-end overflow-auto shrink-0 mt-8 gap-2">
          <ButtonTW variant="outline" label="Cancel" onClick={() => {history.goBack()}} />
          <ButtonTW variant="primary" label="Create League" onClick={onSubmit} />
        </div>
      </div>
    </div>
  )
}
