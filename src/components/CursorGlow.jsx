import React, { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('.flip-card-container') ||
        target.closest('.glass-panel-hover')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Outer soft ambient glow */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-40 transition-transform duration-300 ease-out hidden md:block"
        style={{
          transform: `translate3d(${position.x - 150}px, ${position.y - 150}px, 0)`,
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, rgba(212, 175, 55, 0) 70%)'
        }}
      />

      {/* Inner sharp cursor dot/ring */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-[#D4AF37]/60 transition-all duration-150 ease-out hidden md:block ${
          isHovered ? 'w-12 h-12 border-[#F7E7CE] bg-[#D4AF37]/10 scale-125' : 'w-6 h-6'
        }`}
        style={{
          transform: `translate3d(${position.x - (isHovered ? 24 : 12)}px, ${
            position.y - (isHovered ? 24 : 12)
          }px, 0)`
        }}
      />
    </>
  );
}
