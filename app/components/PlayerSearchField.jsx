import { useMutation, useQuery } from '@apollo/client';
import React, {useEffect, useMemo, useState} from 'react';
import gql from 'graphql-tag';
import InputField from './InputField.jsx';
import Icon from './Icon.jsx';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';
import { Avatar, BodyText, DetailsText, Divider } from './ui/index.js';

const FETCH_LEAGUE_PLAYERS_QUERY = gql`
  query($leagueID: ID, $seasonID: ID) {
    getAllPlayers {
      email
      id
      name
      profilePicture
      username
    }
    getPlayersInLeague(leagueID: $leagueID, seasonID: $seasonID) {
      email
      id
      name
      profilePicture
      username
    }
    getPlayersNotInLeague(leagueID: $leagueID) {
      email
      id
      name
      profilePicture
      username
    }
  }
`;

/**
 * Component for searching for players in a given league
 * with dropdown filtered and selectable results
 * 
 *  ,.................................................,
 * |  Search...                                        |
 *  `'''''''''''''''''''''''''''''''''''''''''''''''''`
 *  |  Steph Curry #30                                |
 *  | ``````````````````````````````````````````````` |
 *  '._______________________________________________.'
 * 
 * 
 */
export default function PlayerSearchField({
  excludeLeague = false,
  height,
  leagueID, // if no leagueID is passed query for all players
  onClick,
  seasonID, // if seasonID is not null, will fetch players in league but NOT season
  selected = {},
  width
}) {
  const [input, setInput] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);
  const { loading, data, error } = useQuery(FETCH_LEAGUE_PLAYERS_QUERY, {
    variables: {leagueID: leagueID, seasonID}
  });

  if (error) {
    // do something with the error
    console.log('error querying for players in the PlayerSearchField. Error: ', error);
  }

  const source = leagueID == null ? data?.getAllPlayers :
    excludeLeague ?
      data?.getPlayersNotInLeague
      : data?.getPlayersInLeague;
  const results = useMemo(() => {
    return input != '' ? source?.filter(player => {
      return player?.username?.includes(input) ||
        player?.name?.includes(input) ||
        player?.email?.includes(input);
    }) ?? [] : []
  }, [data, input]);

  const onRowClick = (player) => {
    onClick(player);
  }

  const inputChange = (input) => {
    if (!resultsOpen) {
      setResultsOpen(true);
    }

    setInput(input);
  }

  const onInputClick = () => {
    if (!resultsOpen) {
      setResultsOpen(true);
    }
  }

  return (
    <>
      <InputField
        autoComplete={false}
        height={height}
        loading={loading}
        onChange={inputChange}
        onClick={onInputClick}
        placeholder="Search for players to add..."
        value={input}
        width={width ?? "700px"}
      />
      {results.length > 0 && resultsOpen && (
        <div className="relative z-[1000]">
          <div className="fixed top-0 left-0 w-screen h-screen" onClick={() => setResultsOpen(false)} />
          <div className="rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white z-[1000] absolute w-full">
            <div className="p-[10px] box-border">
            {results?.map((player, idx) => {
              return (
                <div key={idx} onClick={() => onRowClick(player)}>
                  {idx !== 0 && <Divider className="my-[10px]" />}
                  <div className="flex justify-between overflow-auto items-center">
                    {player.profilePicture && (
                      <Avatar src={player.profilePicture} />
                    )}
                    <BodyText className="w-fit">
                      {player.name ?? player.username}
                    </BodyText>
                    <DetailsText className="grow my-0 mr-0 ml-1">
                      {player.email}
                    </DetailsText>
                    {selected[player.id] ? (
                      <Icon icon="checkFilled" />
                    ) :
                    (
                      <Icon icon="circle" />
                    )}
                  </div>
                </div>
              );
            })}
            </div> 
          </div>
        </div>
      )}
      {source?.length === 0 || source == null ? (
        <div className="relative z-[1000]">
          <div className="rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white z-[1000] absolute w-full">
            <div className="p-[10px] box-border">
              <DetailsText>No players to add.</DetailsText>
            </div> 
          </div>
        </div>
      ) : null}
    </>
  )
}
