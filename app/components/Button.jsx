import React from 'react';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';
import TooltipComponent from './TooltipComponent.jsx';
import { cn } from './ui/cn.js';

const VARIANT_CLASSES = {
  // Main call to action.
  primary: 'bg-indigo-600 text-white shadow-sm hover:shadow-lg hover:bg-indigo-700 active:bg-indigo-800',
  // Secondary action next to a primary one.
  secondary: 'bg-gray-200 text-slate-800 shadow-sm hover:bg-gray-400 active:bg-gray-800 active:text-slate-200',
  // Transparent with a border; designed for the dark page banner.
  flat: 'bg-transparent border border-gray-400 shadow-md hover:shadow-lg hover:text-slate-200 hover:border-gray-200 active:text-slate-900 active:border-gray-900',
  // White with a hairline border, for buttons on light cards and pages.
  outline: 'bg-surface border border-line text-slate-800 shadow-card hover:shadow-card-hover hover:bg-slate-50 active:bg-slate-100',
  // No chrome until hovered, for icon/count buttons inside cards.
  ghost: 'bg-transparent text-slate-800 hover:bg-black/5 active:bg-black/10',
};

/**
 * Button.
 *
 *   <ButtonTW variant="primary" label="Save" onClick={save} isLoading={isSaving} />
 *   <ButtonTW variant="outline" className="h-control rounded-l-none" label="Create" />
 *
 * `className` is merged last, so it can override size, shape or spacing.
 * The button is disabled while `isLoading`, and defaults to type="button"
 * so it never submits a surrounding form by accident.
 */
export const ButtonTW = ({
  children,
  className,
  isDisabled,
  isLoading,
  label,
  onClick,
  tooltip,
  type = 'button',
  variant = 'flat',
}) => (
  <TooltipComponent tooltip={tooltip}>
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
        'disabled:pointer-events-none disabled:opacity-50 h-9 px-4 py-2',
        VARIANT_CLASSES[variant],
        className
      )}
      disabled={isDisabled || isLoading}
      onClick={onClick}
      type={type}>
      {isLoading ? <LoadingSpinnerSpin /> : (<>{children}{label}</>)}
    </button>
  </TooltipComponent>
);

export default ButtonTW;
