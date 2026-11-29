import gql from 'graphql-tag';
import React, {useContext, useState} from 'react';
import { useMutation, useQuery } from '@apollo/client';
import InputField from './InputField.jsx';
import PlayerSearchField from './PlayerSearchField.jsx';
import SearchField from './SearchField.jsx';
import CompactPlayerCard from './CompactPlayerCard.jsx';
import { AuthContext } from '../context/auth';
import Button from './Button.jsx';
import BannerComponent from './BannerComponent.jsx';

const PLAYER_CAPTAIN_QUERY = gql`
  query($seasonID: ID!, $userID: ID!) {
    getCaptains(seasonID: $seasonID) {
      email
      name
      profilePicture
      id
      username
    }
    getSeasonByID(seasonID: $seasonID, userID: $userID) {
      season {
        players {
          email
          id
          name
          username
          profilePicture
        }
      }
    }
  }
`;

const CREATE_TEAM_MUTATION = gql`
  mutation createTeam(
    $bannerPicture: String,
    $captain: ID!,
    $description: String,
    $name: String!,
    $players: [ID]!,
    $profilePicture: String,
    $seasonID: ID,
    $sport: String
  ) {
    createTeam(
      bannerPicture: $bannerPicture,
      captain: $captain,
      description: $description,
      name: $name,
      players: $players,
      profilePicture: $profilePicture,
      seasonID: $seasonID,
      sport: $sport
    ) {
      teamInstance {
        id
        captain {
          email
          name
          profilePicture
          username
        }
        players {
          email
          name
          profilePicture
          username
        }
        team {
          name
        }
      }
    }
  }
`;

const EDIT_TEAM_MUTATION = gql`
  mutation editTeam(
    $captain: ID,
    $name: String,
    $players: [ID!],
    $seasonID: ID!,
    $teamID: ID!
  ) {
    editTeam(
      teamInput: {
        captain: $captain,
        name: $name,
        players: $players,
        seasonID: $seasonID,
        teamID: $teamID
      }
    ) {
      id
      captain {
        email
        name
        profilePicture
        username
      }
      players {
        email
        name
        profilePicture
        username
      }
      team {
        name
      }
    }
  }
`;

/**
 * Component for creating a team
 * Can create a team attached to a season
 * The current user is made the team captain if not otherwise set
 * 
 *  ___________________________________________________________
 *  ,---------------------------------------------------------,
 *  |   ,--------------------------.                          |
 *  |  |     Name...                |   Captain: __________   |
 *  |   `--------------------------`                          |
 *  |   ,----------------------------.                        |
 *  |  |   Add Player...              |                       |
 *  |   '----------------------------'                        |
 *  |   .-------------------,                                 |
 *  |  |  Graham D.       X  |                                |
 *  |   `-------------------`                                 |
 *  |                                                         |
 *  |                                                         |
 *  |              ( Cancel )    ( Create Team )              |
 *  `---------------------------------------------------------`
 * 
 */
const CreateEditTeamComponent = ({ defaultCaptain, isEditing, teamName, teamPlayers, onCancel, onComplete, seasonID, teamID }) => {
  const [name, setName] = useState(isEditing ? (teamName ?? 'Team name not set') : '');
  const [players, setPlayers] = useState(isEditing ? teamPlayers : {});
  const [captain, setCaptain] = useState(defaultCaptain);
  const [mutationError, setMutationError] = useState(null);
  const { user } = useContext(AuthContext);

  const [createTeam, { isSubmitting }] = useMutation(CREATE_TEAM_MUTATION, {
    onCompleted: (res) => {
      onComplete?.(res.createTeam?.teamInstance);
    },
    onError: (error) => {
      console.log('error creating team: ', JSON.stringify(error, null, 2));
      setMutationError(error?.message ?? 'There has been an error, please try again.');
    },
  });

  const [editTeam, { isSubmitting: isEditingTeam }] = useMutation(EDIT_TEAM_MUTATION, {
    onCompleted: res => {
      console.log('completed editing team. res: ', res);
      onComplete?.(res.editTeam);
    },
    onError: error => {
      console.log('error editing team: ', JSON.stringify(error, null, 2));
      setMutationError(error?.message ?? 'There has been an error, please try again.');
    },
  });

  const { loading, data, error } = useQuery(PLAYER_CAPTAIN_QUERY, {
    variables: {seasonID, userID: user.id}
  });

  const filterCaptainResults = (entry, input) => {
    return entry?.name?.toLowerCase().includes(input.toLowerCase()) ||
      entry?.email?.toLowerCase().includes(input.toLowerCase()) ||
      entry?.username?.toLowerCase().includes(input.toLowerCase());
  };

  const filterPlayerResults = (entry, input) => {
    return entry?.name?.includes(input)
      || entry?.username?.includes(input)
      || entry?.email?.includes(input);
  }

  const addRemovePlayers = (player) => {
    const newPlayers = {...players};
    if (!newPlayers[player.id]) {
      newPlayers[player.id] = player;
    } else {
      delete newPlayers[player.id];
    }
    setPlayers(newPlayers);
  }

  const onCreateTeam = () => {
    createTeam({
      variables: {
        name,
        players: Object.keys(players) ?? [],
        captain: captain?.id,
        seasonID
      }
    });
  }

  const onEditTeam = () => {
    editTeam({
      variables: {
        name,
        players: Object.keys(players) ?? [],
        captain: captain?.id,
        seasonID,
        teamID,
      }
    })
  }

  return (
    <div className="rounded-lg bg-[rgba(139,139,139,0.2)] box-border p-5 w-full">
      <div className="flex justify-start overflow-visible flex-col h-full w-full py-0 px-2">
        <h1 className="font-semibold text-2xl m-0">{isEditing ? 'Edit Team' : 'Create team'}</h1>
        <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
        <div className="text-base font-semibold my-2 mx-0">Name</div>
        <InputField errors={name === "" ? 'Name cannot be blank.' : null} loading={isSubmitting || isEditingTeam} name="name" onChange={(input) => setName(input)} placeholder="Create sick team name..." width="100%" value={name} />
        <div className="text-base font-semibold my-2 mx-0">Captain</div>
        <div className="text-xs font-light text-[#696969] overflow-auto mb-1">Please select a captain (they will also be added as a player) </div>
        {captain == null && <SearchField filterResults={filterCaptainResults} label="Select a captain..." loading={loading || isSubmitting || isEditingTeam} onClick={(player) => setCaptain(player)} source={data?.getCaptains ?? []} />}
        {captain != null && (
          <CompactPlayerCard
            name={captain.name ?? captain.username}
            onClick={() => setCaptain(null)}
            picture={captain.profilePicture}
            subLabel={captain.email}
          />
        )}
        <div className="text-base font-semibold my-2 mx-0">Players</div>
        <SearchField filterResults={filterPlayerResults} label="Search players..." loading={loading || isSubmitting || isEditingTeam} onClick={addRemovePlayers} selected={players} source={data?.getSeasonByID?.season?.players ?? []} />
        <div className="flex content-center justify-start overflow-auto flex-wrap">
          {Object.values(players).map((player, idx) => (
            <CompactPlayerCard
              key={`players-${player.id}-${idx}`}
              name={player?.name ?? player?.username}
              onClick={() => addRemovePlayers(player)}
              picture={player.profilePicture}
              subLabel={player.email}
            />
          ))}
        </div>
        {mutationError && <BannerComponent title={mutationError} type="error" />}
        <div className="flex justify-center overflow-auto mt-3">
          <Button isDisabled={false} label="Cancel" loading={isSubmitting || isEditingTeam} onClick={onCancel} />
          <Button isLoading={false} label={isEditing ? 'Save' : "Create Team"} loading={isSubmitting || isEditingTeam} onClick={isEditing ? onEditTeam : onCreateTeam} />
        </div>
      </div>
    </div>
  )
}

export default CreateEditTeamComponent;
