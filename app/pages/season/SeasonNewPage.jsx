import React, {useContext, useState} from 'react';
import InputField from '../../components/InputField.jsx';
import {useHistory} from 'react-router';
import { AuthContext } from '../../context/auth';
import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';
import Icon from '../../components/Icon.jsx';
import { ButtonTW } from '../../components/Button.jsx';
import PlayerSearchField from '../../components/PlayerSearchField.jsx';
import AddPlayerSection from '../../components/AddPlayerSection.jsx';
import useNewSeasonFormHook from '../../hooks/useNewSeasonFormHook';
import SearchField from '../../components/SearchField.jsx';
import { Avatar, BodyText, DetailsText, Divider, PageHeader, SectionHeading, Surface } from '../../components/ui/index.js';

const CREATE_SEASON = gql`
  mutation createSeason(
    $name: String!
    $description: String!
    $end: String!
    $league: ID!
    $players: [ID]!
    $start: String!
  ) {
    createSeason(
      seasonInput: {
        name: $name
        description: $description
        seasonEnd: $end
        league: $league
        players: $players
        seasonStart: $start
      }
    ) {
      name
    }
  }
`;

/**
 * Page for creating a new season
 * 
 *     ,~-----------------------------------~,
 *     | New Season                          |
 *     |                                     |
 *     | Name  :``````````````````````````:  |
 *     | Desc.  :`````````````````````````:  |
 *     | start  :`````````````````````````:  |
 *     |        ``````````````````````````   |
 *     | end  :```````````````````````````:  |
 *     |       ```````````````````````````   |
 *     |                                     |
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
 * 
 */
const SeasonNewPage = ({ match }) => {
  const [errors, setErrors] = useState({});
  const [captains, setCaptains] = useState({});
  const { user } = useContext(AuthContext);
  const history = useHistory();
  const leagueID = match.params?.leagueID;

  const {inputs, setters, validate} = useNewSeasonFormHook();
  const { players } = inputs;
  const { setPlayers } = setters;

  if (user == null) {
    history.push('/login');
  }

  const [createSeason, { isSubmitting }] = useMutation(CREATE_SEASON, {
    onCompleted: (res) => {
      console.log('create season mutation complete. res: ', res);
      history.push(`/league/${leagueID}`);
    },
    onError: (error) => {
      console.log('stringified error on mutation:  ', JSON.stringify(error, null, 2));
    },
    variables: {
      name: inputs.name,
      description: inputs.description ?? '',
      league: leagueID,
      end: inputs.end,
      players: Object.keys(inputs.players) ?? [],
      start: inputs.start
    }
  })

  const onSubmit = () => {
    const errors = validate();
    setErrors(errors);

    if (Object.keys(errors).length === 0) {
      console.log('create season!! inputs: ', inputs);
      createSeason();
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
      
      if (captains[player.id]) {
        const newCaptains = {...captains};
        delete newCaptains[player.id];
        setCaptains(newCaptains);
      }
    }
  }

  const onSelectCaptains = (player) => {
    if (!captains[player.id]) {
      const newCaptainsMap = {...captains};
      newCaptainsMap[player.id] = player;
      setCaptains(newCaptainsMap);
    } else {
      const newCaptainsMap = {...captains};
      delete newCaptainsMap[player.id];
      setCaptains(newCaptainsMap);
    }
  }

  const filterCaptainResults = (player, input) => {
    return player?.name?.includes(input) || player?.email?.includes(input) || player?.username?.includes(input);
  }

  return (
      <div className="flex justify-start overflow-auto flex-col h-full max-w-page w-full my-0 mx-auto py-0 px-3">
        <PageHeader className="mx-auto">New Season</PageHeader>
        <Divider />
        <div className="overflow-scroll rounded-none border-0 h-full max-h-none">
          <div className="flex justify-start overflow-auto flex-col h-full w-full py-0 px-2">
            <SectionHeading className="mt-6 mb-2 mx-0">Name</SectionHeading>
            <InputField errors={errors.name ?? null} name="name" onChange={setters.setName} width="100%" value={inputs.name} />
            <SectionHeading className="mt-6 mb-2 mx-0">Description</SectionHeading>
            <InputField errors={errors.description ?? null} name="description" onChange={setters.setDescription} width="100%" value={inputs.description} />
            <SectionHeading className="mt-6 mb-2 mx-0">Start date</SectionHeading>
            <InputField errors={errors.start ?? null} onChange={setters.setStart} width="100%" value={inputs.sport} type="date" />
            <SectionHeading className="mt-6 mb-2 mx-0">End date</SectionHeading>
            <InputField errors={errors.end ?? null} onChange={setters.setEnd} width="100%" value={inputs.location} type="date" />
            <SectionHeading className="mt-6 mb-2 mx-0">Players</SectionHeading>
            <AddPlayerSection
              isSubmitting={isSubmitting}
              leagueID={leagueID}
              onClose={() => setPlayers({})}
              onSelectPlayer={onSelectPlayer}
              selectedPlayers={players}/>
            <SectionHeading className="mt-6 mb-2 mx-0">Captains</SectionHeading>
            <DetailsText>Select players to be team captains</DetailsText>
            <SearchField filterResults={filterCaptainResults} label="Select a captain..." onClick={onSelectCaptains} selected={captains} source={Object.values(players) ?? []} />
            <div className="flex content-center justify-start overflow-visible flex-wrap shrink-0 w-full">
              {Object.values(captains).map((player, idx) => (
                  <Surface className="shadow-card mt-1 mb-0 mr-1 ml-0" key={player.id ?? idx}>
                    <div className="flex justify-between overflow-auto items-center">
                      {player.profilePicture && (
                        <Avatar src={player.profilePicture} />
                      )}
                      <div className="flex justify-center overflow-auto flex-col">
                        <BodyText className="mb-1">
                          {player.name ?? player.username}
                        </BodyText>
                        <DetailsText>{player.email}</DetailsText>
                      </div>
                      <Icon icon="close" onClick={() => onSelectCaptains(player)} />
                    </div>
                  </Surface>
              ))}
            </div>
            <Divider className="mt-8" />
            <div className="flex justify-center overflow-auto shrink-0 mt-8 gap-2">
              <ButtonTW variant="outline" isDisabled={isSubmitting} isLoading={isSubmitting} label="Cancel" onClick={() => {history.goBack()}} />
              <ButtonTW variant="outline" isDisabled={isSubmitting} isLoading={isSubmitting} label="Create season" onClick={onSubmit} />
            </div>
          </div>
        </div>
      </div>
  )
}

export default SeasonNewPage;
