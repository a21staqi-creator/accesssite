import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AccessBrandLogo } from './AccessBrandLogo';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (params.get('autostart') === '1' || prefersReduced) {
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 0.95,
      ease: 'power2.inOut',
      onUpdate: () => {
        const rounded = Math.round(counter.val);
        setPercent(rounded);
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${counter.val / 100})`;
        }
      },
    }).to(
      rootRef.current,
      {
        yPercent: -100,
        duration: 0.55,
        ease: 'power3.inOut',
      },
      '+=0.08',
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="در حال آماده‌سازی پلتفرم ACCESS"
      className="fixed inset-0 dvh-screen z-[100] bg-[#050505] flex flex-col items-center justify-center px-6"
    >
      <div
        dir="ltr"
        style={{ direction: 'ltr' }}
        className="w-[clamp(140px,36vw,210px)]"
      >
        <AccessBrandLogo variant="icon" animated priority className="w-full h-auto" />
      </div>

      <div className="mt-8 w-56 sm:w-64 space-y-2.5">
        <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
          <div
            ref={barRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full bg-[#A3FF00] origin-right shadow-[0_0_12px_#A3FF00]"
          />
        </div>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="font-display-en tracking-[0.2em] text-[10px]">
            LOADING EXPERIENCE
          </span>
          <span className="font-mono-num text-[#A3FF00] font-bold">
            {percent}%
          </span>
        </div>
      </div>
    </div>
  );
}
