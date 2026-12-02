import React from 'react';
import { cn } from './cn.js';

/**
 * White bordered card container (formerly CardWrapper). Adds a pointer and
 * hover shadow when clickable, and greys out when disabled.
 *
 *   <Surface className="shadow-card mt-1 mr-1">...</Surface>
 */
export const Surface = ({ className, isDisabled, onClick, ...rest }) => (
  <div
    className={cn(
      'max-w-card bg-surface border border-line rounded-card p-5 shadow-card transition-all duration-200',
      isDisabled && 'bg-surface-disabled opacity-70',
      onClick != null && 'cursor-pointer hover:-translate-y-0.5 hover:shadow-card-hover hover:border-brand-ring',
      className
    )}
    onClick={onClick}
    {...rest}
  />
);

/** Horizontal rule. */
export const Divider = ({ className }) => (
  <div className={cn('w-full h-0 border-t border-line/80 mt-3', className)} />
);

/** Vertical rule, for separating items in a row. */
export const VerticalDivider = ({ className }) => (
  <div className={cn('w-0 h-full border-r border-line mx-2.5', className)} />
);
