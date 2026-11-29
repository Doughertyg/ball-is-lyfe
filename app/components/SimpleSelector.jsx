import React, { useState } from 'react';
import { Avatar, BodyText, DetailsText, Divider } from './ui/index.js';


/**
 * Simple Selector Component
 * Show the selected option and a down arrow button
 */
const SimpleSelector = ({ options, value, onClick, grow }) => {
  const [expanded, setExpanded] = useState(false);

  const onEntryClick = (entry) => {
    onClick?.(entry);
    setExpanded(false);
  }

  return (
    <div className={`pb-1 ${grow != null ? 'grow' : ''}`}>
      <div className="flex justify-start overflow-auto">
        {value != null ? value : 'Select'}<div className="cursor-pointer hover:stroke-white hover:fill-black" onClick={() => setExpanded(true)}>  &#9660;</div>
      </div>
      {options?.length > 0 && expanded && (
        <div className="relative z-[1000]">
          <div className="fixed top-0 left-0 w-screen h-screen" onClick={() => setExpanded(false)} />
          <div className="absolute rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white w-full z-[10000]">
            <div className="p-[10px] box-border">
            {options?.map((entry, idx) => {
              return (
                <div className="cursor-pointer hover:stroke-white hover:fill-black" key={idx} onClick={() => onEntryClick(entry)}> 
                  {idx !== 0 && <Divider className="my-[10px]" />}
                  <div className="flex justify-between overflow-auto items-center">
                    <>
                      {entry?.profilePicture && (
                        <Avatar src={entry.profilePicture} />
                      )}
                      <BodyText className="w-fit">
                        {entry?.name ?? 'Name missing'}
                      </BodyText>
                      <DetailsText className="grow my-0 mr-0 ml-1">
                        {entry.description}
                      </DetailsText>
                    </>
                  </div>
                </div>
              );
            })}
            </div> 
          </div>
        </div>
      )}
    </div>
  )
}

export default SimpleSelector;
