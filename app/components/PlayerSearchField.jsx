import { useMutation, useQuery } from '@apollo/client';
import React, {useEffect, useMemo, useState} from 'react';
import gql from 'graphql-tag';
import InputField from './InputField.jsx';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';
import { DropdownEmpty, DropdownItem, DropdownMenu, DropdownOption } from './ui/index.js';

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
        <DropdownMenu onClose={() => setResultsOpen(false)}>
          {results?.map((player, idx) => (
            <DropdownItem
              isSelected={Boolean(selected[player.id])}
              key={idx}
              onClick={() => onRowClick(player)}
              showDivider={idx !== 0}>
              <DropdownOption
                description={player.email}
                name={player.name ?? player.username}
                picture={player.profilePicture}
              />
            </DropdownItem>
          ))}
        </DropdownMenu>
      )}
      {source?.length === 0 || source == null ? (
        <DropdownMenu>
          <DropdownEmpty>No players to add.</DropdownEmpty>
        </DropdownMenu>
      ) : null}
    </>
  )
}
