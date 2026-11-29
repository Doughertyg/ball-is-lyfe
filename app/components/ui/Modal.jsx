import React from 'react';
import { cn } from './cn.js';
import { Surface } from './Surface.jsx';

/**
 * Centered modal dialog over a dimmed backdrop. Clicking the backdrop calls
 * `onClose`; clicks inside the panel don't.
 *
 *   <Modal onClose={onCancel}>
 *     <SectionHeading>Delete this post?</SectionHeading>
 *     <ModalActions>
 *       <ButtonTW variant="outline" label="Cancel" onClick={onCancel} />
 *       <ButtonTW variant="primary" label="Delete" onClick={onConfirm} />
 *     </ModalActions>
 *   </Modal>
 */
export const Modal = ({ children, className, onClose }) => (
  <div
    className="fixed inset-0 z-modal flex items-center justify-center bg-ink/50 backdrop-blur-sm p-4"
    onClick={onClose}>
    <Surface
      aria-modal="true"
      className={cn('max-w-lg w-full rounded-hero p-6 shadow-modal flex flex-col items-center', className)}
      onClick={(e) => e.stopPropagation()}
      role="dialog">
      {children}
    </Surface>
  </div>
);

/** Row of buttons at the bottom of a modal. */
export const ModalActions = ({ children, className }) => (
  <div className={cn('flex w-full justify-end gap-2 mt-5', className)}>
    {children}
  </div>
);
