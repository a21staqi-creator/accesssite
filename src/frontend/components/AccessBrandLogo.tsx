import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AccessBrandLogoProps {
  variant?: 'icon' | 'full' | 'header';
  animated?: boolean;
  priority?: boolean;
  className?: string;
  onAnimationComplete?: () => void;
}

export function AccessBrandLogo({
  variant = 'full',
  animated = false,
  priority = false,
  className = '',
  onAnimationComplete,
}: AccessBrandLogoProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const imgBoxRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!animated || !wrapRef.current) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      onAnimationComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      if (imgBoxRef.current) {
        gsap.fromTo(
          imgBoxRef.current,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }

      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.75, y: 16 },
          {
            opacity: 0.55,
            scale: 1,
            y: 0,
            duration: 0.85,
            delay: 0.12,
            ease: 'power2.out',
            onComplete: () => {
              onAnimationComplete?.();
            },
          },
        );
      } else {
        onAnimationComplete?.();
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [animated, onAnimationComplete]);

  if (variant === 'header') {
    return (
      <div
        dir="ltr"
        style={{ direction: 'ltr' }}
        className={`inline-flex items-center gap-2.5 select-none ${className}`}
      >
        <img
          src="/access-logo-icon.png"
          alt=""
          width={1260}
          height={750}
          loading="eager"
          decoding="async"
          className="h-6 sm:h-7 w-auto object-contain shrink-0 block"
        />
        <img
          src="/access-logo-wordmark.png"
          alt="ACCESS"
          width={2055}
          height={255}
          loading="eager"
          decoding="async"
          className="h-3.5 sm:h-4 w-auto object-contain shrink-0 block"
        />
      </div>
    );
  }

  if (variant === 'icon') {
    return (
      <div
        ref={wrapRef}
        dir="ltr"
        style={{ direction: 'ltr' }}
        className={`relative inline-flex items-center justify-center select-none ${className}`}
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(163, 255, 0, 0.36) 0%, rgba(163, 255, 0, 0.08) 45%, transparent 72%)',
          }}
          className="pointer-events-none absolute -bottom-2 inset-x-4 h-1/2 opacity-50"
        />
        <div ref={imgBoxRef} className="relative w-full">
          <img
            src="/access-logo-icon.png"
            alt="ACCESS"
            width={1260}
            height={750}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            className="w-full h-auto object-contain block"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      dir="ltr"
      style={{ direction: 'ltr' }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(163, 255, 0, 0.32) 0%, rgba(163, 255, 0, 0.08) 46%, transparent 74%)',
        }}
        className="pointer-events-none absolute -bottom-3 inset-x-6 h-1/2 opacity-50"
      />
      <div ref={imgBoxRef} className="relative w-full">
        <img
          src="/access-logo-full.png"
          alt="ACCESS — CONNECT · BUILD · BEYOND"
          width={2100}
          height={1200}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          className="w-full h-auto object-contain block"
        />
      </div>
    </div>
  );
}
