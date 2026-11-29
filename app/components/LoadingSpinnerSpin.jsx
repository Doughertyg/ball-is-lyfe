import React from 'react';
import BasketballSVG from '../icons/basketball-filled.svg';

// Keyframes for `animate-ball-spin` live in tailwind.config.js
const LoadingSpinnerSpin = ({ height, width }) => {
  return (
    <div className="animate-ball-spin h-6 w-6 rounded-full" style={{ height, width }}>
      <BasketballSVG />
    </div>
  )
}

export default LoadingSpinnerSpin;
