import React from 'react';
import BasketballSVG from '../icons/basketball-filled.svg';

// Keyframes for `animate-ball-roll-long` live in tailwind.config.js
const LoadingSpinnerLong = ({ height, width }) => {
  return (
    <div className="animate-ball-roll-long h-6 w-6 rounded-full" style={{ height, width }}>
      <BasketballSVG />
    </div>
  )
}

export default LoadingSpinnerLong;
