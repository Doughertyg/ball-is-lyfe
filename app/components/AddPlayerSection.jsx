import React, { useState} from 'react';
import Icon from './Icon.jsx';
import PlayerSearchField from './PlayerSearchField.jsx';
import { ButtonTW } from './Button.jsx';
import { Avatar, BodyText, DetailsText, SectionHeading, Surface } from './ui/index.js';


/**
 * Component that implements the player search and add component.
 * 
 *  ,--------------------------------------------,
 *  |  User1                                     |
 *  '--------------------------------------------'
 *  :'````````````':
 *  :  User2   (X) :
 *  `--------------`
 */
const AddPlayerSection = ({ excludeLeague, isCollapsible, isSubmitting, label, leagueID, onClose, onSelectPlayer, onSubmit, seasonID, selectedPlayers, submitLabel }) => {
  const [searchExpanded, setSearchExpanded] = useState(!isCollapsible);

  const toggleSearchBar = () => {
    if (searchExpanded) {
      setSearchExpanded(false);
      onClose?.();
    } else {
      setSearchExpanded(true);
    }
  }

  const getExpandedWidth = () => {
    return searchExpanded ? '400px' : '0';
  }

  return (
    <>
      <div className="flex justify-start overflow-visible items-center">
        {label && (<SectionHeading className="my-5 mr-3 ml-0">{label}</SectionHeading>)}
        <div className={`h-full transition-width duration-expand ease-out ${searchExpanded ? 'w-[min(400px,70vw)] overflow-visible' : 'w-0 overflow-hidden'}`}>
          <PlayerSearchField excludeLeague={excludeLeague} leagueID={leagueID} onClick={onSelectPlayer} seasonID={seasonID} selected={selectedPlayers} width={isCollapsible ? getExpandedWidth() : '100%'} />
        </div>
        {isCollapsible && <Icon borderRadius="50%" icon={searchExpanded ? "close" : "plus"} onClick={toggleSearchBar} />}
      </div>
      {Object.keys(selectedPlayers).length > 0 && (
        <>
          <div className="flex content-center justify-start overflow-visible flex-wrap shrink-0 w-full">
            {Object.values(selectedPlayers).map((player, idx) => (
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
                    <Icon icon="close" onClick={() => onSelectPlayer(player)} />
                  </div>
                </Surface>
            ))}
          </div>
          {onSubmit && onClose && (<div className="flex justify-center overflow-auto w-full mt-3 gap-2">
            <ButtonTW variant="outline" isDisabled={isSubmitting} label="Cancel" onClick={toggleSearchBar} />
            <ButtonTW variant="primary" isLoading={isSubmitting} label={submitLabel} onClick={() => onSubmit()} />
          </div>)}
        </>
      )}
    </>
  )
}

export default AddPlayerSection;
