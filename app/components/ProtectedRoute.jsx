import React, { useContext, useEffect, useState } from 'react';
import { Redirect, Route, useLocation } from 'react-router-dom';

import { AuthContext } from '../context/auth';
import LoadingSpinnerSpin from './LoadingSpinnerSpin.jsx';

const AUTH_STATUS = {
  CHECKING: 'CHECKING',
  READY: 'READY',
  FAILED: 'FAILED',
};

/**
 * Renders `component` only once the access token has been confirmed (or
 * refreshed). Until then it shows a spinner, so protected pages never render
 * with an undefined `user`. If the refresh fails, redirects to the splash page.
 */
function ProtectedRoute({ component: Component, ...rest }) {
  const { user, checkAndRefreshToken } = useContext(AuthContext);
  const { pathname } = useLocation();
  const [status, setStatus] = useState(user ? AUTH_STATUS.READY : AUTH_STATUS.CHECKING);

  useEffect(() => {
    let cancelled = false;

    checkAndRefreshToken()
      .then(() => {
        if (!cancelled) setStatus(AUTH_STATUS.READY);
      })
      .catch(() => {
        if (!cancelled) setStatus(AUTH_STATUS.FAILED);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname, checkAndRefreshToken]);

  return (
    <Route
      {...rest}
      render={(props) => {
        if (status === AUTH_STATUS.FAILED) {
          return <Redirect to="/" />;
        }
        if (status === AUTH_STATUS.CHECKING || user == null) {
          return (
            <div className="flex w-full justify-center pt-10">
              <LoadingSpinnerSpin />
            </div>
          );
        }
        return <Component {...props} />;
      }}
    />
  );
}

export default ProtectedRoute;
