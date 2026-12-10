import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigationTransition } from '../context/NavigationContext';

gsap.registerPlugin(ScrollTrigger);

const FLOATING_CHEVRONS = [
  { id: 'c1', top: '18%', right: '8%', size: 96, speed: -70, lime: true, opacity: 0.14 },
  { id: 'c2', top: '38%', left: '7%', size: 132, speed: -110, lime: false, opacity: 0.1 },
  { id: 'c3', top: '58%', right: '11%', size: 78, speed: -60, lime: false, opacity: 0.11 },
  { id: 'c4', top: '76%', left: '12%', size: 112, speed: -95, lime: true, opacity: 0.12 },
];

export function FloatingLambdaBackdrop() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { capabilities, prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion || !capabilities.enableHeavyEffects || !containerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = containerRef.current!.querySelectorAll<HTMLElement>('.lambda-parallax');
      items.forEach((el) => {
        const speed = Number(el.dataset.speed || -70);
        gsap.to(el, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [capabilities.enableHeavyEffects, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {FLOATING_CHEVRONS.map((item) => (
        <div
          key={item.id}
          data-speed={item.speed}
          style={{
            top: item.top,
            right: item.right,
            left: item.left,
            opacity: item.opacity,
          }}
          className="lambda-parallax absolute will-change-transform"
        >
          <svg
            width={item.size}
            height={Math.round(item.size * 0.66)}
            viewBox="0 0 120 80"
            fill="none"
          >
            <path
              d="M10 72 L54 10 Q60 3 66 10 L110 72"
              stroke={item.lime ? '#A3FF00' : '#CBD5E1'}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
