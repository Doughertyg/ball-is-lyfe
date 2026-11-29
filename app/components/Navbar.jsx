import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

import ProfileCircle from '../icons/profilecircle.svg';
import Icon from './Icon.jsx';
import Logout from '../icons/logout.svg';

const NAV_LINKS = [
  { to: '/home', label: 'Home' },
  { to: '/leagues', label: 'Leagues' },
  { to: '/seasons', label: 'Seasons' },
  { to: '/teams', label: 'Teams' },
  { to: '/schedule', label: 'Schedule' },
];

/**
 * Navbar menu component
 * - header shows the user's picture and name; clicking opens a side drawer
 * - drawer has links for Home, Leagues, Seasons, Teams, Schedule and Logout
 */
const Navbar = ({ user, logoutCallback }) => {
  const [expanded, setExpanded] = useState(false);
  const displayName = user.name ?? user.username ?? 'Missing User Name';

  const getProfilePicture = (size = 'h-10 w-10') => (
    user.profilePicture ? (
      <img
        className={`${size} rounded-full object-cover ring-2 ring-brand ring-offset-2 ring-offset-white`}
        referrerPolicy="no-referrer"
        src={user.profilePicture}
      />
    ) : (
      <ProfileCircle className={size} />
    )
  );

  return (
    <>
      <button
        className='flex items-center gap-3 rounded-2xl py-1 pl-1 pr-3 transition-colors hover:bg-slate-100'
        onClick={() => setExpanded(true)}
        type='button'>
        {getProfilePicture()}
        <div className='hidden flex-col items-start leading-tight sm:flex'>
          <span className='text-sm font-bold text-ink'>{displayName}</span>
          <span className='text-[10px] font-bold uppercase tracking-wider text-brand'>Menu</span>
        </div>
      </button>

      <div
        className={`fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${expanded ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setExpanded(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-modal transition-transform duration-300 ease-out ${expanded ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='flex items-center justify-between border-b border-line p-5'>
          <NavLink className='flex items-center gap-3' onClick={() => setExpanded(false)} to='/profile'>
            {getProfilePicture('h-11 w-11')}
            <div className='flex flex-col leading-tight'>
              <span className='font-bold text-ink'>{displayName}</span>
              {user.email && <span className='text-xs text-muted'>{user.email}</span>}
            </div>
          </NavLink>
          <Icon icon='close' onClick={() => setExpanded(false)} />
        </div>
        <nav className='flex flex-1 flex-col gap-1 p-3'>
          {NAV_LINKS.map(link => (
            <NavLink
              activeClassName='!bg-brand-soft !text-brand'
              className='rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink'
              key={link.to}
              onClick={() => setExpanded(false)}
              to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className='border-t border-line p-3'>
          <NavLink
            className='flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600'
            onClick={logoutCallback}
            to='/login'>
            <Logout className='h-5 w-5' />
            Log out
          </NavLink>
        </div>
      </aside>
    </>
  )
}

export default Navbar;
