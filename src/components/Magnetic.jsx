import { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function Magnetic({ children }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    
    // Calculate distance from center of element
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Magnetic pull strength (higher fraction = stronger pull)
    setPosition({ x: middleX * 0.4, y: middleY * 0.4 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  // Ultra-responsive spring config for a snappy return and pull
  const springConfig = { stiffness: 200, damping: 15, mass: 0.1 };
  const springX = useSpring(position.x, springConfig);
  const springY = useSpring(position.y, springConfig);

  return (
    <motion.div
      style={{ position: 'relative', display: 'inline-block', zIndex: 50, x: springX, y: springY }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      className="magnetic-wrapper"
    >
      {children}
    </motion.div>
  );
}
