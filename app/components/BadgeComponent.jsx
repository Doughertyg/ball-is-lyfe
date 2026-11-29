import React from 'react';

const STATUS_ICON_CLASS_MAP = {
  ACTIVE: 'bg-status-active shadow-glow-active',
  CONFIRMED: 'bg-status-confirmed shadow-glow-confirmed',
  INACTIVE: 'bg-status-inactive shadow-glow-inactive',
  DRAFT: 'bg-status-draft shadow-glow-draft',
  CANCELLED: 'bg-status-cancelled shadow-glow-cancelled'
}

const DEFAULT_STATUS_ICON_CLASSES = 'bg-status-inactive shadow-glow-default';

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
      className={`rounded-pill border border-line text-muted h-fit pt-0.5 pr-1 pb-px pl-3 w-fit ${color == null ? 'bg-surface-muted' : ''}`}
      style={color != null ? { backgroundColor: color } : undefined}>
      <div className="flex justify-center overflow-auto items-center h-full">
        {label ?? "Status"}
        {status && <div className={`rounded-full h-1.5 w-1.5 m-2 ml-3 ${STATUS_ICON_CLASS_MAP[status] ?? DEFAULT_STATUS_ICON_CLASSES}`} />}
      </div>
    </div>
  )
}

export default BadgeComponent;
