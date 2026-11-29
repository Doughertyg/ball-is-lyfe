import React, { useState} from 'react';
import Icon from './Icon.jsx';
import PlayerSearchField from './PlayerSearchField.jsx';
import Button from './Button.jsx';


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
        {label && (<div className="text-base font-semibold my-5 mr-3 ml-0">{label}</div>)}
        <div className={`h-full transition-width duration-[240ms] ease-out ${searchExpanded ? 'w-[400px] overflow-visible' : 'w-0 overflow-hidden'}`}>
          <PlayerSearchField excludeLeague={excludeLeague} leagueID={leagueID} onClick={onSelectPlayer} seasonID={seasonID} selected={selectedPlayers} width={isCollapsible ? getExpandedWidth() : '100%'} />
        </div>
        {isCollapsible && <Icon borderRadius="50%" icon={searchExpanded ? "close" : "plus"} onClick={toggleSearchBar} />}
      </div>
      {Object.keys(selectedPlayers).length > 0 && (
        <>
          <div className="flex content-center justify-start overflow-visible flex-wrap shrink-0 w-full">
            {Object.values(selectedPlayers).map((player, idx) => (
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
                    <Icon icon="close" onClick={() => onSelectPlayer(player)} />
                  </div>
                </div>
            ))}
          </div>
          {onSubmit && onClose && (<div className="flex justify-center overflow-auto w-full mt-3">
            <Button isDisabled={isSubmitting} label="Cancel" onClick={toggleSearchBar} />
            <Button isLoading={isSubmitting} label={submitLabel} onClick={() => onSubmit()} />
          </div>)}
        </>
      )}
    </>
  )
}

export default AddPlayerSection;
