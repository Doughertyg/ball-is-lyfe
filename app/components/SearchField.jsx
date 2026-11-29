import React, { useMemo, useState} from 'react';
import InputField from './InputField.jsx';
import Icon from './Icon.jsx';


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
        <div className="relative z-[1000]">
          <div className="fixed top-0 left-0 w-screen h-screen" onClick={() => setResultsOpen(false)} />
          <div className="absolute rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white w-full z-[10000]">
            <div className="p-[10px] box-border">
            {results?.map((entry, idx) => {
              return (
                <div className="cursor-pointer" key={idx} onClick={() => onResultClick(entry)}> 
                  {idx !== 0 && <div className="w-full h-0 border-t border-black/10 my-[10px]" />}
                  <div className="flex justify-between overflow-auto items-center">
                    {getResultComponent ? getResultComponent(entry, idx) : (
                      <>
                        {entry.profilePicture && (
                          <img className="rounded-full h-8 w-8 m-1" referrerPolicy="no-referrer" src={entry.profilePicture} />
                        )}
                        <div className="text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-fit">
                          {entry.name ?? entry.username ?? 'Name missing'}
                        </div>
                        <div className="text-xs font-light text-[#696969] overflow-auto grow my-0 mr-0 ml-1">
                          {entry.description}
                        </div>
                      </>)}
                    {selected != null && (selected[entry.id ?? entry] ? (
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
      {(source?.length === 0 || source == null) && resultsOpen ? (
        <div className="relative z-[1000]">
          <div className="fixed top-0 left-0 w-screen h-screen" onClick={() => setResultsOpen(false)} />
            <div className="absolute rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white w-full z-[10000]">
              <div className="p-[10px] box-border">
                <div className="text-xs font-light text-[#696969] overflow-auto">Nothin to search.</div>
              </div> 
            </div>
        </div>
      ) : null}
    </div>
  )
}
