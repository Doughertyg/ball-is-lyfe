import React, { useEffect, useState } from 'react';

function FadeInTransition({ children, opacity: opacityProp }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);

    return () => {
      setVisible(false);
    }
  }, []);

  return (
    <div
      className={`transition-opacity duration-[2000ms] ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={visible && opacityProp != null ? { opacity: opacityProp } : undefined}>
      {children}
    </div>
  )
}

export default FadeInTransition;
