import React, {useContext, useState} from 'react';
import InputField from '../../components/InputField.jsx';
import {useHistory} from 'react-router';
import { AuthContext } from '../../context/auth';
import gql from 'graphql-tag';
import { useMutation } from '@apollo/client';
import Icon from '../../components/Icon.jsx';
import Button from '../../components/Button.jsx';
import PlayerSearchField from '../../components/PlayerSearchField.jsx';
import AddPlayerSection from '../../components/AddPlayerSection.jsx';
import useNewSeasonFormHook from '../../hooks/useNewSeasonFormHook';
import SearchField from '../../components/SearchField.jsx';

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
      <div className="flex justify-start overflow-auto flex-col h-full max-w-[800px] w-full my-0 mx-auto py-0 px-3">
        <h1 className="font-semibold text-2xl my-5 mx-auto">New Season</h1>
        <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
        <div className="overflow-scroll rounded-none border-0 h-full max-h-none">
          <div className="flex justify-start overflow-auto flex-col h-full w-full py-0 px-2">
            <div className="text-base font-semibold mt-6 mb-2 mx-0">Name</div>
            <InputField errors={errors.name ?? null} name="name" onChange={setters.setName} width="100%" value={inputs.name} />
            <div className="text-base font-semibold mt-6 mb-2 mx-0">Description</div>
            <InputField errors={errors.description ?? null} name="description" onChange={setters.setDescription} width="100%" value={inputs.description} />
            <div className="text-base font-semibold mt-6 mb-2 mx-0">Start date</div>
            <InputField errors={errors.start ?? null} onChange={setters.setStart} width="100%" value={inputs.sport} type="date" />
            <div className="text-base font-semibold mt-6 mb-2 mx-0">End date</div>
            <InputField errors={errors.end ?? null} onChange={setters.setEnd} width="100%" value={inputs.location} type="date" />
            <div className="text-base font-semibold mt-6 mb-2 mx-0">Players</div>
            <AddPlayerSection
              isSubmitting={isSubmitting}
              leagueID={leagueID}
              onClose={() => setPlayers({})}
              onSelectPlayer={onSelectPlayer}
              selectedPlayers={players}/>
            <div className="text-base font-semibold mt-6 mb-2 mx-0">Captains</div>
            <div className="text-xs font-light text-[#696969] overflow-auto">Select players to be team captains</div>
            <SearchField filterResults={filterCaptainResults} label="Select a captain..." onClick={onSelectCaptains} selected={captains} source={Object.values(players) ?? []} />
            <div className="flex content-center justify-start overflow-visible flex-wrap shrink-0 w-full">
              {Object.values(captains).map((player, idx) => (
                  <div className="max-w-[400px] bg-white border border-black/10 rounded-lg p-4 shadow-[0_0_10px_rgba(0,0,0,0.07)] mt-1 mb-0 mr-1 ml-0" key={player.id ?? idx}>
                    <div className="flex justify-between overflow-auto items-center">
                      {player.profilePicture && (
                        <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={player.profilePicture} />
                      )}
                      <div className="flex justify-center overflow-auto flex-col">
                        <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-full mb-1">
                          {player.name ?? player.username}
                        </div>
                        <div className="text-xs font-light text-[#696969] overflow-auto">{player.email}</div>
                      </div>
                      <Icon icon="close" onClick={() => onSelectCaptains(player)} />
                    </div>
                  </div>
              ))}
            </div>
            <div className="w-full h-0 border-t border-black/10 mt-8" />
            <div className="flex justify-center overflow-auto shrink-0 mt-8">
              <Button isDisabled={isSubmitting} isLoading={isSubmitting} label="Cancel" onClick={() => {history.goBack()}} />
              <Button isDisabled={isSubmitting} isLoading={isSubmitting}  label="Create season" onClick={onSubmit} />
            </div>
          </div>
        </div>
      </div>
  )
}

export default SeasonNewPage;
