import React, {useState} from 'react';
import Icon from './Icon.jsx';
import { Avatar, BodyText, DetailsText, Divider } from './ui/index.js';

/**
 * Dropdown selector component 
 * options prop is an array of the selectable options
 * Each option should have a name value to be displayed
 * and a value value used for setting the selection
 *  ,.................................................,
 * |  Select                                          |
 *  `'''''''''''''''''''''''''''''''''''''''''''''''''`
 *  |  Steph Curry #30                                |
 *  | ``````````````````````````````````````````````` |
 *  '._______________________________________________.'
 */
const DropdownSelector = ({
  getCustomEntryComponent,
  onClick,
  options,
  selected,
  value
}) => {
  const [resultsOpen, setResultsOpen] = useState(false);

  const onEntryClick = (entry) => {
    if (selected == null) { // if not multiselect, close selector on click
      setResultsOpen(false);
    }

    onClick?.(entry);
  }
  
  return (
    <div className="flex justify-center overflow-visible flex-col grow">
      <div className="bg-white rounded-lg box-border border border-black/10 h-auto w-full max-w-[400px] leading-5 p-3" onClick={() => setResultsOpen(true)}>
        {value != null ? value : <DetailsText>Select...</DetailsText>}
      </div>
      {options?.length > 0 && resultsOpen && (
        <div className="relative z-[1000]">
          <div className="fixed top-0 left-0 w-screen h-screen" onClick={() => setResultsOpen(false)} />
          <div className="absolute rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white w-full z-[10000]">
            <div className="p-[10px] box-border">
            {options?.map((entry, idx) => {
              return (
                <div className="cursor-pointer hover:stroke-white hover:fill-black" key={idx} onClick={() => onEntryClick(entry)}> 
                  {idx !== 0 && <Divider className="my-[10px]" />}
                  <div className="flex justify-between overflow-auto items-center">
                    {getCustomEntryComponent ? getCustomEntryComponent(entry, idx) : (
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
                      </>)}
                    {selected != null && (selected[entry.value ?? entry.id] ? (
                      <Icon icon="checkFilled" />
                    ) :
                    (
                      <Icon icon="circle" />
                    ))}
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

export default DropdownSelector;
