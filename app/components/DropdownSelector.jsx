import React, {useState} from 'react';
import { DetailsText, DropdownItem, DropdownMenu, DropdownOption } from './ui/index.js';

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
      <div className="bg-white rounded-xl border border-line h-auto w-full max-w-card leading-5 px-4 py-3 text-sm text-ink shadow-sm cursor-pointer transition-colors hover:border-slate-300" onClick={() => setResultsOpen(true)}>
        {value != null ? value : <DetailsText>Select...</DetailsText>}
      </div>
      {options?.length > 0 && resultsOpen && (
        <DropdownMenu onClose={() => setResultsOpen(false)}>
          {options?.map((entry, idx) => (
            <DropdownItem
              isSelected={selected != null ? Boolean(selected[entry.value ?? entry.id]) : undefined}
              key={idx}
              onClick={() => onEntryClick(entry)}
              showDivider={idx !== 0}>
              {getCustomEntryComponent ? getCustomEntryComponent(entry, idx) : (
                <DropdownOption
                  description={entry.description}
                  name={entry?.name ?? 'Name missing'}
                  picture={entry?.profilePicture}
                />
              )}
            </DropdownItem>
          ))}
        </DropdownMenu>
      )}
    </div>
  )
}

export default DropdownSelector;
