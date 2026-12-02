import React from 'react';

import FadeInTransition from './transitions/FadeInTransition.jsx';
import { Avatar, cn, DetailsText, InitialsAvatar, SectionHeading, Surface } from './ui/index.js';



function PlayerCard({className, email, onClick, name, picture, username}) {
  const getPlayerInitials = (name, username) => {
    const nameInitials = name != null ? name.slice(0, 1) + name.split(' ')[1]?.slice(0, 1) : null;
    const usernameInitials = username != null ? username.slice(0, 1) + username.slice(1,2) : null;

    return nameInitials ?? usernameInitials;
  }

  return (
    <FadeInTransition>
      <div className="h-tile-h relative w-tile-w shrink-0 snap-start">
        <div className="w-tile-w">
          <Surface className={cn('h-tile-h overflow-hidden p-0', className)} onClick={onClick}>
            <div className="flex h-full flex-col items-center">
              <div className="h-14 w-full bg-gradient-to-br from-ink via-indigo-950 to-brand" />
              <div className="-mt-9">
                {picture != null ? (
                  <Avatar className="m-0 h-avatar-lg w-avatar-lg ring-4" src={picture} />
                ) : (
                  <InitialsAvatar className="m-0 h-avatar-lg w-avatar-lg ring-4">
                    {getPlayerInitials(name, username)?.toUpperCase()}
                  </InitialsAvatar>
                )}
              </div>
              <div className="flex w-full flex-col items-center px-4 pb-4 pt-2 text-center">
                <div className="line-clamp-2 w-full"><SectionHeading className="text-[15px]">{name ?? username}</SectionHeading></div>
                {username && <span className="eyebrow mt-0.5 line-clamp-1 text-brand">@{username}</span>}
                {email && <DetailsText className="mt-1 line-clamp-1 w-full overflow-hidden">{email}</DetailsText>}
              </div>
            </div>
          </Surface>
        </div>
      </div>
    </FadeInTransition>
  )
}

export default PlayerCard;
