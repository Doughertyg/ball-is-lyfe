import React, {useState} from 'react';
import { DetailsText } from './ui/index.js';

/**
 * Tool tip component that shows a modal with the tooltip text
 *  ,-------------------,
 * |   Tooltip text...  |
 *  '-----------------._:,
 */
const TooltipComponent = ({ children, tooltip }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  if (tooltip == null) {
    return children;
  }

  const enter = () => {
    setShowTooltip(true);
  }

  const leave = () => {
    setShowTooltip(false);
  }

  return (
    <div className="relative" onMouseLeave={leave}>
      <div className={`transition-opacity duration-500 ease-in-out ${showTooltip ? 'opacity-100' : 'opacity-0'}`}>
        <div className="rounded-xl shadow-popover bg-ink z-dropdown fixed w-fit">
          <div className="px-3 py-2 w-fit">
            <DetailsText className="text-white">{tooltip}</DetailsText>
          </div>
        </div>
      </div>
      {children}
      <div className="absolute inset-0" onMouseEnter={enter} />
    </div>
    
  )
}

export default TooltipComponent;
