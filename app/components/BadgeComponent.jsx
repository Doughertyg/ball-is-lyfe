import React from 'react';

const STATUS_ICON_CLASS_MAP = {
  ACTIVE: 'bg-[springgreen] shadow-[0_0_5px_5px_rgba(173,255,47,0.8)]',
  CONFIRMED: 'bg-[dodgerblue] shadow-[0_0_5px_5px_rgba(30,144,255,0.3)]',
  INACTIVE: 'bg-[dimgrey] shadow-[0_0_5px_5px_rgba(105,105,105,0.5)]',
  DRAFT: 'bg-[darkorange] shadow-[0_0_5px_5px_rgba(255,140,0,0.5)]',
  CANCELLED: 'bg-[red] shadow-[0_0_5px_5px_rgba(255,0,0,0.3)]'
}

const DEFAULT_STATUS_ICON_CLASSES = 'bg-[dimgrey] shadow-[0_0_5px_5px_rgba(0,0,0,0.1)]';

const getColors = (status) => {
  switch(status) {
    case 'info':
      return {
        bg: 'bg-yellow-500',
        border: 'border-yellow-500',
        text: 'text-yellow-500'
      };
    case 'warning':
      return {
        bg: 'bg-red-500',
        border: 'border-red-500',
        text: 'text-red-500'
      };
    case 'active':
      return {
        bg: 'bg-green-500',
        border: 'border-green-500',
        text: 'text-green-500'
      };
    case 'confirmed':
      return {
        bg: 'bg-blue-500',
        border: 'border-blue-500',
        text: 'text-blue-500'
      };
    default: 
      return {
        bg: 'bg-gray-400',
        border: 'border-gray-400',
        text: 'text-gray-400'
      };
  }
}

export const BadgeTW = ({
  label,
  status,
  variant = 'flat',
  border = false
}) => {
  const colors = getColors(status);
  const flatStyle = `${border ? 'border-2 border-solid' : 'border-none'} ${colors.border} ${colors.text}`;
  const primaryStyle = `shadow-md ${colors.bg} text-white`;
  const style = variant === 'flat' ? flatStyle : variant === 'primary' ? primaryStyle : '';

  return (
    <div className={`${style} inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium max-h-6 px-2.5 py-1 text-xs text-foreground`}>
      {label}
      {variant !== 'primary' && <span className={`animate-ping h-3 w-3 inline-flex rounded-full ${colors.bg} opacity-75`} />}
    </div>
  )
}


/**
 * Component that displays a status badge
 * 
 * ,---------------,
 * :  Active {O}   :
 * '---------------'
 * 
 * A color can be passed in to set a custom background color
 * Or a status from the enum ACTIVE, INACTIVE, DRAFT, CANCELLED 
 *   can be passed to set the color based on status
 */
const BadgeComponent = ({ label, status, color }) => {
  return (
    <div
      className={`rounded-[20px] border border-black/10 text-[dimgrey] h-fit pt-0.5 pr-1 pb-px pl-3 w-fit ${color == null ? 'bg-[rgba(239,239,239,1)]' : ''}`}
      style={color != null ? { backgroundColor: color } : undefined}>
      <div className="flex justify-center overflow-auto items-center h-full">
        {label ?? "Status"}
        {status && <div className={`rounded-full h-1.5 w-1.5 m-2 ml-3 ${STATUS_ICON_CLASS_MAP[status] ?? DEFAULT_STATUS_ICON_CLASSES}`} />}
      </div>
    </div>
  )
}

export default BadgeComponent;
