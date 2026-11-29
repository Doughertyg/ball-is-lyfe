import React from 'react';

import FadeInTransition from './transitions/FadeInTransition.jsx';
import { Avatar, cn, DetailsText, Divider, InitialsAvatar, PageHeader, SectionHeading, Surface } from './ui/index.js';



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
          <Surface className={cn('shadow-[0_0_10px_rgba(0,0,0,0.07)] h-[200px] pt-4 pb-0 px-4', className)} onClick={onClick}>
            <div className="bg-white flex flex-col items-start h-full">
              {picture != null ? (
                <div className="flex justify-center w-full">
                  <Avatar className="rounded h-[65px] w-[65px]" src={picture} />
                </div>) :
                (
                  <div className="flex justify-center w-full">
                    <InitialsAvatar className="rounded h-[65px] w-[65px]">{getPlayerInitials(name, username).toUpperCase()}
                    </InitialsAvatar>
                  </div>
                )
              }
              <Divider className="mb-2" />
              <div className="text-ellipsis whitespace-pre-line line-clamp-2 max-w-full w-full"><PageHeader className="m-0">{name ?? username}</PageHeader></div>
              {email && <div className="text-ellipsis whitespace-pre-line line-clamp-1 max-w-full w-full"><DetailsText className="overflow-hidden w-full mb-1"><SectionHeading>{email}</SectionHeading></DetailsText></div>}
              {username && <DetailsText className="overflow-hidden w-full mb-1">{username}</DetailsText>}
            </div>
          </Surface>
        </div>
      </div>
    </FadeInTransition>
  )
}

export default PlayerCard;
