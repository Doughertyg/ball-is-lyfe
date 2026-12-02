import React from 'react';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';
import TooltipComponent from './TooltipComponent.jsx';
import { cn } from './ui/cn.js';

const CAPS = 'uppercase tracking-wider font-bold text-xs';

const VARIANT_CLASSES = {
  // Main call to action: vivid indigo with a soft colored glow.
  primary: `${CAPS} bg-brand text-white shadow-brand hover:bg-brand-hover hover:shadow-lg active:translate-y-px`,
  // Dark navy, for "Enter league" style full-width card actions.
  dark: `${CAPS} bg-ink text-white shadow-sm hover:bg-ink-soft hover:shadow-md active:translate-y-px`,
  // Secondary action next to a primary one.
  secondary: `${CAPS} bg-brand-soft text-brand hover:bg-indigo-100 active:bg-indigo-200`,
  // Translucent glass button; designed for the dark page banner.
  flat: `${CAPS} bg-white/10 text-white border border-white/20 backdrop-blur-sm hover:bg-white/20 hover:border-white/40 active:bg-white/5`,
  // White with a hairline border, for buttons on light cards and pages.
  outline: 'bg-surface border border-line text-ink font-semibold shadow-sm hover:border-slate-300 hover:bg-slate-50 active:bg-slate-100',
  // No chrome until hovered, for icon/count buttons inside cards.
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200',
  // Destructive action.
  danger: `${CAPS} bg-danger text-white shadow-sm hover:bg-red-700 active:translate-y-px`,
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
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-ring',
        'disabled:pointer-events-none disabled:opacity-50 h-10 px-5 py-2',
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
