import { useMutation, useQuery } from '@apollo/client';
import React, {useEffect, useMemo, useState} from 'react';
import gql from 'graphql-tag';
import InputField from './InputField.jsx';
import Icon from './Icon.jsx';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';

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
                  {idx !== 0 && <div className="w-full h-0 border-t border-black/10 my-[10px]" />}
                  <div className="flex justify-between overflow-auto items-center">
                    {player.profilePicture && (
                      <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={player.profilePicture} />
                    )}
                    <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
                      {player.name ?? player.username}
                    </div>
                    <div className="text-xs font-light text-[#696969] overflow-auto grow my-0 mr-0 ml-1">
                      {player.email}
                    </div>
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
              <div className="text-xs font-light text-[#696969] overflow-auto">No players to add.</div>
            </div> 
          </div>
        </div>
      ) : null}
    </>
  )
}
