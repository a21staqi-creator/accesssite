import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useNavigationTransition } from '../context/NavigationContext';
import { computeMarqueeSpeed } from '../utils/motionHelpers';

const MARQUEE_ITEMS = [
  'CONNECT',
  'BUILD',
  'BEYOND',
  'GLOBAL ACCESS',
  'CLOUD READY',
  'DEVELOPER FIRST',
  'ENDLESS POSSIBILITIES',
];

export function VelocityMarquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollVelocityRef, prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion) return;

    const tween = gsap.to(track, {
      xPercent: 50,
      duration: 24,
      ease: 'none',
      repeat: -1,
    });

    const scaleTo = gsap.quickTo(tween, 'timeScale', {
      duration: 0.25,
      ease: 'power2.out',
    });
    let lastScale = 1;

    const tick = () => {
      const targetScale = computeMarqueeSpeed(1, scrollVelocityRef.current, 4.5);
      if (Math.abs(targetScale - lastScale) > 0.03) {
        lastScale = targetScale;
        scaleTo(targetScale);
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      tween.kill();
    };
  }, [scrollVelocityRef, prefersReducedMotion]);

  const row = (
    <div className="flex items-center gap-8 shrink-0 px-4" dir="ltr">
      {MARQUEE_ITEMS.map((text, idx) => (
        <React.Fragment key={`${text}-${idx}`}>
          <span className="font-display-en text-sm sm:text-base font-semibold tracking-[0.26em] text-slate-300 whitespace-nowrap">
            {text}
          </span>
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#A3FF00] shadow-[0_0_8px_#A3FF00] shrink-0"
          />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y border-white/10 bg-[#080A0D] py-4 select-none"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  );
}
