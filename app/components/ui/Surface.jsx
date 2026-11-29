import React from 'react';
import { cn } from './cn.js';

/**
 * White bordered card container (formerly CardWrapper). Adds a pointer and
 * hover shadow when clickable, and greys out when disabled.
 *
 *   <Surface className="shadow-[0_0_10px_rgba(0,0,0,0.07)] mt-1 mr-1">...</Surface>
 */
export const Surface = ({ className, isDisabled, onClick, ...rest }) => (
  <div
    className={cn(
      'max-w-[400px] bg-white border border-black/10 rounded-lg p-4',
      isDisabled && 'bg-[lightgrey]',
      onClick != null && 'cursor-pointer hover:shadow-[0_0_15px_rgba(0,0,0,0.1)]',
      className
    )}
    onClick={onClick}
    {...rest}
  />
);

/** Horizontal rule. */
export const Divider = ({ className }) => (
  <div className={cn('w-full h-0 border-t border-black/10 mt-[10px]', className)} />
);

/** Vertical rule, for separating items in a row. */
export const VerticalDivider = ({ className }) => (
  <div className={cn('w-0 h-full border-r border-black/10 mx-[10px]', className)} />
);
