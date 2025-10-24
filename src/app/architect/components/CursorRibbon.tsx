"use client";

import { useEffect, useRef, useState } from "react";

export function CursorRibbon() {
  const ribbonRef = useRef<HTMLDivElement>(null);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const ribbonX = useRef(0);
  const ribbonY = useRef(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };

    const handleScroll = () => {
      // Hide ribbon when scrolling past hero section (approximately viewport height)
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight;
      setIsVisible(scrollPosition < heroHeight * 0.9);
    };

    const animateRibbon = () => {
      const smoothness = 0.08;
      ribbonX.current += (mouseX.current - ribbonX.current) * smoothness;
      ribbonY.current += (mouseY.current - ribbonY.current) * smoothness;
      
      if (ribbonRef.current) {
        ribbonRef.current.style.left = ribbonX.current + 'px';
        ribbonRef.current.style.top = ribbonY.current + 'px';
      }
      
      animationFrameId = requestAnimationFrame(animateRibbon);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('scroll', handleScroll);
    animateRibbon();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div 
        ref={ribbonRef}
        className="cursor-ribbon"
        style={{
          position: 'fixed',
          width: '1600px',
          height: '1600px',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      />
      <style jsx>{`
        .cursor-ribbon::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(0deg);
          width: 100%;
          height: 100%;
          background: conic-gradient(
            from 0deg,
            transparent 0%,
            rgba(96, 59, 252, 0.15) 8%,
            rgba(147, 51, 234, 0.20) 20%,
            rgba(168, 85, 247, 0.18) 32%,
            rgba(147, 51, 234, 0.15) 44%,
            transparent 55%,
            transparent 100%
          );
          filter: blur(70px);
          animation: ribbonRotate 12s linear infinite;
        }

        @keyframes ribbonRotate {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>
    </>
  );
}
