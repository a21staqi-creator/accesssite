import React, { useEffect, useRef } from 'react';
import { useNavigationTransition } from '../context/NavigationContext';

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const { scrollProgressRef, prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    const update = () => {
      if (barRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const fallbackProgress =
          docHeight > 0 ? window.scrollY / docHeight : 0;
        const progress =
          scrollProgressRef.current > 0
            ? scrollProgressRef.current
            : fallbackProgress;
        barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
      rafId = window.requestAnimationFrame(update);
    };

    rafId = window.requestAnimationFrame(update);
    return () => window.cancelAnimationFrame(rafId);
  }, [scrollProgressRef, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[2.5px] z-[70] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)' }}
        className="h-full w-full origin-right bg-gradient-to-l from-[#A3FF00] via-[#D9FF4D] to-[#A3FF00] shadow-[0_0_12px_rgba(163,255,0,0.85)]"
      />
    </div>
  );
}
