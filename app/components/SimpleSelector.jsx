import React, { useState } from 'react';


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
                  {idx !== 0 && <div className="w-full h-0 border-t border-black/10 my-[10px]" />}
                  <div className="flex justify-between overflow-auto items-center">
                    <>
                      {entry?.profilePicture && (
                        <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={entry.profilePicture} />
                      )}
                      <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
                        {entry?.name ?? 'Name missing'}
                      </div>
                      <div className="text-xs font-light text-[#696969] overflow-auto grow my-0 mr-0 ml-1">
                        {entry.description}
                      </div>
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
