import React from 'react';
import Icon from '../Icon.jsx';
import { Avatar } from './Avatar.jsx';
import { cn } from './cn.js';
import { Divider } from './Surface.jsx';
import { BodyText, DetailsText } from './Text.jsx';

/**
 * Menu panel that opens below its trigger. Render it right after the
 * trigger, inside the same column. Pass `onClose` to close on an outside
 * click.
 *
 *   {isOpen && (
 *     <DropdownMenu onClose={() => setIsOpen(false)}>
 *       {options.map((option, idx) => (
 *         <DropdownItem key={option.id} showDivider={idx !== 0} onClick={() => pick(option)}>
 *           <DropdownOption name={option.name} picture={option.profilePicture} />
 *         </DropdownItem>
 *       ))}
 *     </DropdownMenu>
 *   )}
 */
export const DropdownMenu = ({ children, className, onClose }) => (
  <div className="relative z-dropdown">
    {onClose && <div className="fixed top-0 left-0 w-screen h-screen" onClick={onClose} />}
    <div className={cn('absolute w-full mt-2 z-popover rounded-2xl border border-line bg-surface shadow-popover p-2', className)}>
      {children}
    </div>
  </div>
);

/**
 * One clickable row in a DropdownMenu. `isSelected` (true/false) shows a
 * check/empty circle for multi-select menus; leave it undefined otherwise.
 */
export const DropdownItem = ({ children, className, isSelected, onClick, showDivider }) => (
  <div className="cursor-pointer" onClick={onClick}>
    {showDivider && <Divider className="my-1" />}
    <div className={cn('flex items-center justify-between overflow-auto rounded-xl px-2 py-1.5 transition-colors hover:bg-brand-soft', className)}>
      {children}
      {isSelected != null && <Icon icon={isSelected ? 'checkFilled' : 'circle'} />}
    </div>
  </div>
);

/** Default row content: optional picture, name, and a muted description. */
export const DropdownOption = ({ description, name, picture }) => (
  <>
    {picture && <Avatar src={picture} />}
    <BodyText className="w-fit">{name}</BodyText>
    <DetailsText className="grow ml-1">{description}</DetailsText>
  </>
);

/** Message shown inside a DropdownMenu when there is nothing to list. */
export const DropdownEmpty = ({ children }) => <DetailsText>{children}</DetailsText>;
