import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigationTransition } from '../context/NavigationContext';

gsap.registerPlugin(ScrollTrigger);

interface MaskedHeadlineProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  triggerOnMount?: boolean;
}

export function MaskedHeadline({
  lines,
  as = 'h2',
  className = '',
  triggerOnMount = false,
}: MaskedHeadlineProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const { prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const innerLines = el.querySelectorAll('.mask-line-inner');
      if (triggerOnMount) {
        gsap.from(innerLines, {
          yPercent: 100,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.06,
          clearProps: 'transform,opacity',
        });
      } else {
        gsap.from(innerLines, {
          yPercent: 100,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, triggerOnMount]);

  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-1">
          <span className="mask-line-inner block">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
