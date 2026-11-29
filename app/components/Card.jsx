import React from 'react';

import FadeInTransition from './transitions/FadeInTransition.jsx';

function Card({body, bodyTitle, bodySubTitle, className, onClick, subTitle, title}) {
  return (
    <FadeInTransition>
      <div className={`max-w-[400px] bg-white border border-black/10 rounded-lg p-4 shadow-[0_0_10px_rgba(0,0,0,0.07)] h-[200px] w-[165px] ${onClick != null ? 'cursor-pointer hover:shadow-[0_0_15px_rgba(0,0,0,0.1)]' : ''} ${className ?? ''}`} onClick={onClick}>
        <div className="bg-white flex flex-col items-start">
          <h1 className="font-semibold text-2xl m-0">{title}</h1>
          {bodyTitle && <div className="text-xs font-light text-[#696969] overflow-hidden"><div className="text-base font-semibold m-0">{bodyTitle}</div></div>}
          {bodySubTitle && <div className="text-xs font-light text-[#696969] overflow-hidden mb-1">{bodySubTitle}</div>}
          <div className="text-xs font-light text-[#696969] overflow-hidden">{subTitle}</div>
          <div className="w-full h-0 border-t border-black/10 mt-[10px]" />
          <div className="flex flex-col bg-white rounded-md h-full w-full overflow-hidden pt-2 text-ellipsis whitespace-nowrap items-start">
            <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-full">{body}</div>
          </div>
        </div>
      </div>
    </FadeInTransition>
  )
}

export default Card;
