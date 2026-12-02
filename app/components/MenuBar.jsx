import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import { AuthContext } from '../context/auth';
import Navbar from './Navbar.jsx';

/** Square brand tile used in the header and footer. */
export const BrandMark = ({ className = '' }) => (
  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-[11px] font-black tracking-tight text-white shadow-brand ${className}`}>
    RLN
  </div>
);

function MenuBar() {
  const path = useLocation()?.pathname || '/';
  const { user, logout } = useContext(AuthContext);

  const authLink = path === '/register'
    ? { to: '/login', label: 'Log in' }
    : path === '/login'
      ? { to: '/register', label: 'Register' }
      : null;

  const linkClass = 'rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 transition-colors hover:bg-slate-100 hover:text-ink';
  const ctaClass = 'rounded-xl bg-brand px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-brand transition-colors hover:bg-brand-hover';

  return (
    <header className='sticky top-0 z-40 h-16 shrink-0 w-full border-b border-line/80 bg-white'>
      <div className='mx-auto flex h-full max-w-full items-center justify-between px-4'>
        <NavLink className='flex items-center gap-3' to={user ? '/home' : '/'}>
          <BrandMark />
          <div className='hidden flex-col leading-none sm:flex'>
            <span className='font-display text-lg font-extrabold uppercase tracking-tight text-ink'>Rec League Nation</span>
            <span className='mt-1 text-[11px] font-medium text-muted'>recleaguenation.com</span>
          </div>
        </NavLink>
        {user ? (
          <Navbar user={user} logoutCallback={logout} />
        ) : (
          <nav className='flex items-center gap-2'>
            {authLink ? (
              <NavLink className={authLink.to === '/register' ? ctaClass : linkClass} exact to={authLink.to}>
                {authLink.label}
              </NavLink>
            ) : (
              <>
                <NavLink className={linkClass} exact to='/login'>Log in</NavLink>
                <NavLink className={ctaClass} exact to='/register'>Register</NavLink>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}

export default MenuBar;
