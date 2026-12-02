import React from 'react';
import BasketballSVG from '../icons/basketball-filled.svg';

// Keyframes for `animate-ball-bounce` live in tailwind.config.js
const LoadingSpinnerBounce = ({ height, width }) => {
  return (
    <div className="animate-ball-bounce h-6 w-6 rounded-full" style={{ height, width }}>
      <BasketballSVG />
    </div>
  )
}

export default LoadingSpinnerBounce;
