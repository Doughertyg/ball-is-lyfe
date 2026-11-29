import React, { useState } from 'react';
import { DropdownItem, DropdownMenu, DropdownOption } from './ui/index.js';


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
        {value != null ? value : 'Select'}<div className="cursor-pointer" onClick={() => setExpanded(true)}>  &#9660;</div>
      </div>
      {options?.length > 0 && expanded && (
        <DropdownMenu onClose={() => setExpanded(false)}>
          {options?.map((entry, idx) => (
            <DropdownItem key={idx} onClick={() => onEntryClick(entry)} showDivider={idx !== 0}>
              <DropdownOption
                description={entry.description}
                name={entry?.name ?? 'Name missing'}
                picture={entry?.profilePicture}
              />
            </DropdownItem>
          ))}
        </DropdownMenu>
      )}
    </div>
  )
}

export default SimpleSelector;
