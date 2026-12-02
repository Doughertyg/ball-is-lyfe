import React, { useState } from 'react';
import SearchField from './SearchField.jsx';
import Icon from './Icon.jsx';


/**
 * Component for a collapsible search field
 *   Accepts a source which is searched against
 *   results are rendered as a list/modal 
 * 
 *   ,-----------------------------------------,
 *   |  Search...                              | (X)
 *   '-----------------------------------------'
 *   |          results                        |
 *   |-----------------------------------------|
 *   |          results                        |
 *    '---------------------------------------'
 */
const CollapsibleSearchField = ({
  filterResults,
  forceExpanded,
  getResultComponent,
  getRightButton,
  height,
  isDisabled,
  label,
  loading,
  onClick,
  onClose,
  selected,
  source,
}) => {
  const [expanded, setExpanded] = useState(forceExpanded ?? false);

  const toggleExpanded = () => {
    if (expanded) {
      setExpanded(false);
      onClose?.();
    } else {
      setExpanded(true);
    }
  }

  return (
    <>
      <div className="flex justify-start overflow-visible items-center">
        <div className={`flex h-full relative transition-width duration-expand ease-out ${expanded ? 'w-[min(400px,70vw)] overflow-visible' : 'w-0 overflow-hidden'}`}>
          <SearchField
            borderRadius={getRightButton != null ? "8px 0 0 8px" : null}
            filterResults={filterResults}
            getResultComponent={getResultComponent}
            height={height}
            isDisabled={isDisabled}
            label={label}
            loading={loading}
            onClick={onClick}
            selected={selected}
            source={source}
            width="100%"
          />
          {getRightButton && (
            <div className="shrink-0">
              {getRightButton?.()}
            </div>
          )}
        </div>
        {forceExpanded != true && <Icon borderRadius="50%" icon={expanded ? "close" : "plus"} onClick={toggleExpanded} />}
      </div>
    </>
  )
}

export default CollapsibleSearchField;
