import React from 'react';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';
import TooltipComponent from './TooltipComponent.jsx';

export const ButtonTW = ({
  children,
  className,
  isDisabled,
  isLoading,
  label,
  onClick,
  variant = 'flat',
  tooltip
}) => {
  const style = variant === 'primary' ? (
    'bg-indigo-600 text-white shadow-sm hover:shadow-lg hover:bg-indigo-700 active:bg-indigo-800'
  ) : variant === 'secondary' ? (
    `bg-gray-200 text-slate-800 shadow-sm hover:bg-gray-400 active:bg-gray-800 active:text-slate-200`
  ) : variant === 'flat' ? (
    'bg-transparent border border-gray-400 shadow-md hover:shadow-lg hover:text-slate-200 hover:border-gray-200 active:text-slate-900 active:border-gray-900'
  ) : '';

  const baseStyle = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors
      focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 max-h-9 px-4 py-2`

  return (
    <TooltipComponent tooltip={tooltip}>
      <button
        disabled={isDisabled || isLoading}
        onClick={onClick}
        className={`${baseStyle} ${style} ${className}`}
      >
        {isLoading ? <LoadingSpinnerSpin /> : (<>{children}{label}</>)}
      </button>
    </TooltipComponent>
  )
}

// Maps the legacy Button style props onto Tailwind classes. Values that
// aren't in a lookup table fall back to an inline style so nothing is lost.
const BORDER = { none: 'border-0' };
const BORDER_RADIUS = { '0 8px 8px 0': 'rounded-l-none rounded-r-lg' };
const BOX_SHADOW = { none: 'shadow-none' };
const HEIGHT = { '40px': 'h-10', '46px': 'h-[46px]' };
const MARGIN = { '0': 'm-0', '4px': 'm-1' };
const MARGIN_TOP = { '4px': 'mt-1', '10px': 'mt-[10px]' };
const WIDTH = { '100%': 'w-full' };

const pick = (value, table, fallback, cssProp, style) => {
  if (value == null) return fallback;
  if (table[value] != null) return table[value];
  style[cssProp] = value;
  return '';
};

export function getLegacyButtonClasses({
  border,
  borderRadius,
  boxShadow,
  disabled,
  height,
  margin,
  marginTop,
  primary,
  secondary,
  width
}) {
  const style = {};
  const classes = [
    'py-2 px-5',
    pick(border, BORDER, 'border border-black/10', 'border', style),
    pick(borderRadius, BORDER_RADIUS, 'rounded', 'borderRadius', style),
    pick(boxShadow, BOX_SHADOW, 'shadow-[0_0_10px_rgba(0,0,0,0.07)]', 'boxShadow', style),
    pick(height, HEIGHT, 'h-auto', 'height', style),
    pick(margin, MARGIN, 'm-1', 'margin', style),
    // the original CSS always reset margin-top after `margin`
    pick(marginTop, MARGIN_TOP, 'mt-0', 'marginTop', style),
    pick(width, WIDTH, 'w-auto', 'width', style),
  ];

  if (disabled) {
    classes.push('bg-[darkgrey] text-[dimgrey] cursor-default');
  } else {
    classes.push('cursor-pointer hover:shadow-[0_0_15px_rgba(0,0,0,0.15)] active:bg-[teal] active:text-white');
    if (primary) {
      classes.push('bg-[lightskyblue] text-white hover:bg-[dodgerblue]');
    } else if (secondary) {
      classes.push('bg-[lightgrey] text-white hover:bg-[darkgrey]');
    } else {
      classes.push('bg-white text-black');
    }
  }

  return { className: classes.filter(Boolean).join(' '), style };
}

function Button({
  border,
  borderRadius,
  boxShadow,
  children,
  height = "40px",
  isDisabled,
  isLoading,
  label,
  margin,
  marginTop,
  onClick,
  primary,
  secondary,
  tooltip,
  width
}) {
  const { className, style } = getLegacyButtonClasses({
    border, borderRadius, boxShadow, disabled: isDisabled, height, margin, marginTop, primary, secondary, width
  });

  return (
    <>
      <TooltipComponent tooltip={tooltip}>
        <button className={className} style={style} disabled={isDisabled} onClick={onClick}>
          <div className="flex justify-center overflow-auto">
            {isLoading ? <LoadingSpinnerSpin /> : (<>{children}{label}</>)}
          </div>
        </button>
      </TooltipComponent>
    </>
  )
}

export default Button;
