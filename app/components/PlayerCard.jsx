import React from 'react';

import FadeInTransition from './transitions/FadeInTransition.jsx';



function PlayerCard({className, email, onClick, name, picture, username}) {
  const getPlayerInitials = (name, username) => {
    const nameInitials = name != null ? name.slice(0, 1) + name.split(' ')[1]?.slice(0, 1) : null;
    const usernameInitials = username != null ? username.slice(0, 1) + username.slice(1,2) : null;

    return nameInitials ?? usernameInitials;
  }

  return (
    <FadeInTransition>
      <div className="h-[200px] relative w-[165px]">
        <div className="w-[165px] hover:z-[1000] hover:absolute hover:w-auto">
          <div className={`max-w-[400px] bg-white border border-black/10 rounded-lg shadow-[0_0_10px_rgba(0,0,0,0.07)] h-[200px] pt-4 pb-0 px-4 ${onClick != null ? 'cursor-pointer hover:shadow-[0_0_15px_rgba(0,0,0,0.1)]' : ''} ${className ?? ''}`} onClick={onClick}>
            <div className="bg-white flex flex-col items-start h-full">
              {picture != null ? (
                <div className="flex justify-center w-full">
                  <img className="rounded h-[65px] w-[65px] m-1" referrerPolicy="no-referrer" src={picture} />
                </div>) :
                (
                  <div className="flex justify-center w-full">
                    <div className="flex items-center justify-center bg-[rgb(85,82,219)] text-white text-2xl font-semibold rounded h-[65px] w-[65px] m-1">{getPlayerInitials(name, username).toUpperCase()}
                    </div>
                  </div>
                )
              }
              <div className="w-full h-0 border-t border-black/10 mt-[10px] mb-2" />
              <div className="text-ellipsis whitespace-pre-line line-clamp-2 max-w-full w-full"><h1 className="font-semibold text-2xl m-0">{name ?? username}</h1></div>
              {email && <div className="text-ellipsis whitespace-pre-line line-clamp-1 max-w-full w-full"><div className="text-xs font-light text-[#696969] overflow-hidden w-full mb-1"><div className="text-base font-semibold m-0">{email}</div></div></div>}
              {username && <div className="text-xs font-light text-[#696969] overflow-hidden w-full mb-1">{username}</div>}
            </div>
          </div>
        </div>
      </div>
    </FadeInTransition>
  )
}

export default PlayerCard;
