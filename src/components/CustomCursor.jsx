import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the mouse movement using springs
  const springX = useSpring(mouseX, { stiffness: 500, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 28, mass: 0.5 });

  useEffect(() => {
    // Hide default cursor in CSS globally handled in index.css optionally
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - 16); // Center the cursor (32/2)
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOver = (e) => {
      // Check if hovering over a clickable element
      if (
        e.target.tagName.toLowerCase() === 'a' ||
        e.target.tagName.toLowerCase() === 'button' ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.classList.contains('cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  const spotlightBackground = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(59, 130, 246, 0.07), transparent 40%)`;

  return (
    <>
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0 hidden md:block"
        style={{ background: spotlightBackground }}
      />
      
      <motion.div
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? "rgba(168, 85, 247, 0.4)" : "rgba(59, 130, 246, 0.8)",
          border: isHovered ? "1px solid rgba(168, 85, 247, 0.8)" : "0px solid transparent",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-screen hidden md:block"
      />
      {/* Tiny dot in the middle */}
      <motion.div
        style={{
          x: useSpring(mouseX, { stiffness: 1000, damping: 40 }),
          y: useSpring(mouseY, { stiffness: 1000, damping: 40 }),
        }}
        className="fixed top-[12px] left-[12px] w-2 h-2 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference hidden md:block"
      />
    </>
  );
};

export default CustomCursor;
