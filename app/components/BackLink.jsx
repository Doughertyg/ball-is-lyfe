import React from 'react';
import { Link } from 'react-router-dom';

/** Small "← Back to ..." link shown above a page banner. */
const BackLink = ({ children, to }) => (
  <Link
    className='group inline-flex w-fit items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-brand'
    to={to}>
    <span className='transition-transform group-hover:-translate-x-0.5'>←</span>
    {children}
  </Link>
);

export default BackLink;
