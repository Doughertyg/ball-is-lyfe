import React from 'react';
import Icon from './Icon.jsx';

const CompactPlayerCard = ({
  picture,
  name,
  onClick,
  subLabel
}) => {
  return (
    <div className="max-w-[400px] bg-white border border-black/10 rounded-lg p-4 shadow-[0_0_10px_rgba(0,0,0,0.07)] mt-1 mb-0 mr-1 ml-0">
      <div className="flex justify-start overflow-auto items-center">
        {picture && (
          <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={picture} />
        )}
        <div className="flex justify-center overflow-auto flex-col grow">
          <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-full mb-1">
            {name}
          </div>
          <div className="text-xs font-light text-[#696969] overflow-auto">{subLabel}</div>
        </div>
        <Icon icon="close" onClick={onClick} />
      </div>
    </div>
  )
};

export default CompactPlayerCard;
