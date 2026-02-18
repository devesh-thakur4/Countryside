import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Check if device is touch-enabled
    if (window.matchMedia("(pointer: coarse)").matches) {
      return; 
    }

    const cursor = cursorRef.current;
    const ring = ringRef.current;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursor) {
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }

      // Check for hover targets
      const target = e.target as HTMLElement;
      const isClickable = target.closest('a') || target.closest('button') || target.closest('input') || target.closest('select') || target.closest('textarea');
      setIsHovering(!!isClickable);
    };

    const animateRing = () => {
      // Lerp functionality for smooth trailing
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (ring) {
        ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animationId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Hide on mobile via CSS media query helper (or just standard logic)
  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-gold rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block transition-all duration-300 ease-out"
        style={{ width: isHovering ? '4px' : '8px', height: isHovering ? '4px' : '8px' }}
      />
      <div 
        ref={ringRef} 
        className={`fixed top-0 left-0 border border-gold/50 rounded-full pointer-events-none z-[9998] hidden md:block transition-all duration-300 ease-out ${isHovering ? 'w-[60px] h-[60px] border-gold-glow border-opacity-80' : 'w-9 h-9'}`}
      />
    </>
  );
};

export default CustomCursor;