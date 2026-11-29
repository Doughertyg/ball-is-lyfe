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
        <div className="rounded-md shadow-[0_0_5px_5px_rgba(0,0,0,0.07)] bg-white z-[1000] fixed w-fit">
          <div className="p-2 w-fit">
            <DetailsText>{tooltip}</DetailsText>
          </div>
        </div>
      </div>
      {children}
      <div className="absolute inset-0" onMouseEnter={enter} />
    </div>
    
  )
}

export default TooltipComponent;
