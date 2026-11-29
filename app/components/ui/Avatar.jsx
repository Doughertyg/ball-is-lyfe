import React from 'react';
import { cn } from './cn.js';

/**
 * Round profile picture. Defaults to 32px; override size/shape with className.
 *
 *   <Avatar src={player.profilePicture} />
 *   <Avatar src={picture} className="h-avatar-lg w-avatar-lg rounded" />
 */
export const Avatar = ({ alt = '', className, src, ...rest }) => (
  <img
    alt={alt}
    className={cn('rounded-full h-8 w-8 m-1 object-cover ring-2 ring-white shadow-sm', className)}
    referrerPolicy="no-referrer"
    src={src}
    {...rest}
  />
);

/** Placeholder shown when there's no picture: initials on a colored tile. */
export const InitialsAvatar = ({ children, className, ...rest }) => (
  <div
    className={cn(
      'flex items-center justify-center bg-gradient-to-br from-brand to-violet-500 text-white text-2xl leading-normal font-bold tracking-tight rounded-full h-8 w-8 m-1 ring-2 ring-white shadow-sm',
      className
    )}
    {...rest}>
    {children}
  </div>
);
