import React, { useMemo, useState} from 'react';
import InputField from './InputField.jsx';
import { DropdownEmpty, DropdownItem, DropdownMenu, DropdownOption } from './ui/index.js';


/**
 * Component for searching a list of items
 * with dropdown filtered and selectable results
 * 
 *  ,.................................................,
 * |  Search...                                        |
 *  `'''''''''''''''''''''''''''''''''''''''''''''''''`
 *  |  Steph Curry #30                                |
 *  | ``````````````````````````````````````````````` |
 *  '._______________________________________________.'
 * 
 * 
 */
export default function SearchField({
  borderRadius,
  filterResults,
  getResultComponent,
  height,
  isDisabled,
  label,
  loading,
  onClick,
  selected,
  source,
  width
}) {
  const [input, setInput] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);

  const results = useMemo(() => {
    return input != '' ? source?.filter(entry => {
      return filterResults(entry, input);
    }) ?? [] : []
  }, [source, input, filterResults]);

  const onInputClick = () => {
    if (!resultsOpen) {
      setResultsOpen(true);
    }
  }

  const onResultClick = (entry) => {
    onClick?.(entry);
    if (selected == null) {
      // not multiselect, close results
      setResultsOpen(false);
    }
  }

  return (
    <div className="flex justify-center overflow-visible flex-col grow">
      <InputField
        autoComplete={false}
        borderRadius={borderRadius}
        disabled={isDisabled}
        height={height}
        loading={loading}
        onChange={(input) => setInput(input)}
        onClick={onInputClick}
        placeholder={label ?? "Search..."}
        value={input}
        width={width ?? "700px"}
      />
      {results.length > 0 && resultsOpen && (
        <DropdownMenu onClose={() => setResultsOpen(false)}>
          {results?.map((entry, idx) => (
            <DropdownItem
              isSelected={selected != null ? Boolean(selected[entry.id ?? entry]) : undefined}
              key={idx}
              onClick={() => onResultClick(entry)}
              showDivider={idx !== 0}>
              {getResultComponent ? getResultComponent(entry, idx) : (
                <DropdownOption
                  description={entry.description}
                  name={entry.name ?? entry.username ?? 'Name missing'}
                  picture={entry.profilePicture}
                />
              )}
            </DropdownItem>
          ))}
        </DropdownMenu>
      )}
      {(source?.length === 0 || source == null) && resultsOpen ? (
        <DropdownMenu onClose={() => setResultsOpen(false)}>
          <DropdownEmpty>Nothin to search.</DropdownEmpty>
        </DropdownMenu>
      ) : null}
    </div>
  )
}
