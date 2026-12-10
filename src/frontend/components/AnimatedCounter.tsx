import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigationTransition } from '../context/NavigationContext';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedCounterProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({
  end,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: AnimatedCounterProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const { prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const formatVal = (n: number) =>
      `${prefix}${new Intl.NumberFormat('fa-IR', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(n)}${suffix}`;

    if (prefersReducedMotion) {
      el.textContent = formatVal(end);
      return;
    }

    let started = false;
    const obj = { val: 0 };
    el.textContent = formatVal(0);

    const runCount = () => {
      if (started) return;
      started = true;
      gsap.to(obj, {
        val: end,
        duration: 1.35,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = formatVal(obj.val);
        },
      });
    };

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 95%',
      once: true,
      refreshPriority: -1,
      onEnter: runCount,
      onEnterBack: runCount,
      onRefresh: (self) => {
        if (self.progress > 0 || self.isActive) {
          runCount();
        }
      },
    });

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runCount();
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);

    return () => {
      st.kill();
      io.disconnect();
      gsap.killTweensOf(obj);
    };
  }, [end, decimals, prefix, suffix, prefersReducedMotion]);

  return <span ref={spanRef} className={className} />;
}
