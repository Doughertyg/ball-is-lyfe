import React from 'react';
import { cn } from './cn.js';

/**
 * Text primitives. Each one owns its typography; pass `className` for
 * spacing or one-off tweaks (it wins over the defaults).
 *
 *   <PageHeader>Season 4</PageHeader>
 *   <SectionHeading className="mb-2">Teams</SectionHeading>
 *   <BodyText>{post.body}</BodyText>
 *   <DetailsText className="ml-1">{player.email}</DetailsText>
 */

/** Page title, an <h1>. */
export const PageHeader = ({ className, ...rest }) => (
  <h1 className={cn('font-semibold text-2xl leading-10 my-5', className)} {...rest} />
);

/** Bold label above a section or group. */
export const SectionHeading = ({ className, ...rest }) => (
  <div className={cn('text-base font-semibold', className)} {...rest} />
);

/** Main body copy, clamped to 3 lines. */
export const BodyText = ({ className, ...rest }) => (
  <div
    className={cn('text-base text-left text-ellipsis whitespace-pre-line line-clamp-3 max-w-full w-full', className)}
    {...rest}
  />
);

/** Small, light grey secondary text. Turns into a link style when clickable. */
export const DetailsText = ({ className, onClick, ...rest }) => (
  <div
    className={cn(
      'text-xs leading-normal font-light text-muted overflow-auto',
      onClick && 'cursor-pointer hover:text-accent',
      className
    )}
    onClick={onClick}
    {...rest}
  />
);
