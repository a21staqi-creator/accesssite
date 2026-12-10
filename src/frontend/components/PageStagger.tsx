import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLocation } from 'react-router-dom';
import { useNavigationTransition } from '../context/NavigationContext';

export function PageStagger({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { pathname } = useLocation();
  const { prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('.stagger-item');
      if (targets.length > 0) {
        gsap.from(targets, {
          y: 14,
          opacity: 0,
          duration: 0.48,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [pathname, prefersReducedMotion]);

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}
