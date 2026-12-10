import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useNavigationTransition } from '../context/NavigationContext';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const { capabilities } = useNavigationTransition();
  const enabled = capabilities.enableCustomCursor;

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return;

    const dotX = gsap.quickTo(dotRef.current, 'x', { duration: 0.08, ease: 'power3.out' });
    const dotY = gsap.quickTo(dotRef.current, 'y', { duration: 0.08, ease: 'power3.out' });
    const ringX = gsap.quickTo(ringRef.current, 'x', { duration: 0.24, ease: 'power3.out' });
    const ringY = gsap.quickTo(ringRef.current, 'y', { duration: 0.24, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      dotRef.current!.style.opacity = '1';
      ringRef.current!.style.opacity = '1';
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, select, textarea');
      if (interactive) {
        gsap.to(ringRef.current, {
          scale: 1.65,
          borderColor: 'rgba(163, 255, 0, 0.9)',
          backgroundColor: 'rgba(163, 255, 0, 0.08)',
          duration: 0.2,
        });
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, select, textarea');
      if (interactive) {
        gsap.to(ringRef.current, {
          scale: 1,
          borderColor: 'rgba(163, 255, 0, 0.45)',
          backgroundColor: 'transparent',
          duration: 0.2,
        });
      }
    };

    const onLeaveDoc = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    document.addEventListener('mouseleave', onLeaveDoc);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mouseleave', onLeaveDoc);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[95] pointer-events-none">
      <div
        ref={dotRef}
        style={{ opacity: 0, transform: 'translate(-50%, -50%)' }}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#A3FF00] shadow-[0_0_10px_#A3FF00]"
      />
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#A3FF00]/45 transition-colors"
      />
    </div>
  );
}
