import React, { useEffect, useState } from 'react';
import { useNavigationTransition } from '../context/NavigationContext';

interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

export function TouchRipple() {
  const { capabilities } = useNavigationTransition();
  const [ripples, setRipples] = useState<RipplePoint[]>([]);

  useEffect(() => {
    if (!capabilities.enableTouchRipple) return;

    let nextId = 1;
    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const id = nextId++;
      setRipples((prev) => [
        ...prev.slice(-4),
        { id, x: touch.clientX, y: touch.clientY },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 480);
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [capabilities.enableTouchRipple]);

  if (!capabilities.enableTouchRipple || ripples.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[94] pointer-events-none overflow-hidden"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
          className="touch-ripple-ring fixed w-11 h-11 rounded-full border border-[#A3FF00]/70 bg-[#A3FF00]/10"
        />
      ))}
    </div>
  );
}
