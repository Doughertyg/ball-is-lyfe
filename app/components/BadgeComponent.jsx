import React from 'react';

const STATUS_ICON_CLASS_MAP = {
  ACTIVE: 'bg-status-active shadow-glow-active',
  CONFIRMED: 'bg-status-confirmed shadow-glow-confirmed',
  INACTIVE: 'bg-status-inactive shadow-glow-inactive',
  DRAFT: 'bg-status-draft shadow-glow-draft',
  CANCELLED: 'bg-status-cancelled shadow-glow-cancelled'
}

const DEFAULT_STATUS_ICON_CLASSES = 'bg-status-inactive shadow-glow-default';

// Soft tinted chip per status, plus the solid color for the pulsing dot.
const getColors = (status) => {
  switch(status) {
    case 'info':
      return { chip: 'bg-amber-50 text-amber-700 ring-amber-200', solid: 'bg-amber-500 text-white', dot: 'bg-amber-500' };
    case 'warning':
      return { chip: 'bg-red-50 text-red-700 ring-red-200', solid: 'bg-red-500 text-white', dot: 'bg-red-500' };
    case 'active':
      return { chip: 'bg-emerald-50 text-emerald-700 ring-emerald-200', solid: 'bg-emerald-500 text-white', dot: 'bg-emerald-500' };
    case 'confirmed':
      return { chip: 'bg-blue-50 text-blue-700 ring-blue-200', solid: 'bg-blue-500 text-white', dot: 'bg-blue-500' };
    default:
      return { chip: 'bg-slate-100 text-slate-600 ring-slate-200', solid: 'bg-slate-500 text-white', dot: 'bg-slate-400' };
  }
}

export const BadgeTW = ({
  label,
  status,
  variant = 'flat',
  border = false
}) => {
  const colors = getColors(status);
  const style = variant === 'primary'
    ? `${colors.solid} shadow-sm`
    : `${colors.chip} ${border ? 'ring-1 ring-inset' : ''}`;

  return (
    <div className={`chip ${style}`}>
      {variant !== 'primary' && (
        <span className="relative inline-flex h-2 w-2">
          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${colors.dot} opacity-60`} />
          <span className={`relative inline-flex h-2 w-2 rounded-full ${colors.dot}`} />
        </span>
      )}
      {label}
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
      className={`chip h-fit w-fit border border-line text-slate-600 ${color == null ? 'bg-surface' : ''}`}
      style={color != null ? { backgroundColor: color } : undefined}>
      {status && <span className={`rounded-full h-2 w-2 ${STATUS_ICON_CLASS_MAP[status] ?? DEFAULT_STATUS_ICON_CLASSES}`} />}
      {label ?? "Status"}
    </div>
  )
}

export default BadgeComponent;
