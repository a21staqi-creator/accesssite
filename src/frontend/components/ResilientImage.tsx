import React, { useState, useEffect, useRef } from 'react';
import { Layers } from 'lucide-react';
import gsap from 'gsap';
import { useNavigationTransition } from '../context/NavigationContext';
import { clampSkew } from '../utils/motionHelpers';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
  priority?: boolean;
  velocitySkew?: boolean;
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  fallbackTitle,
  priority = false,
  velocitySkew = false,
  width = 800,
  height = 600,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const { scrollVelocityRef, capabilities } = useNavigationTransition();

  useEffect(() => {
    if (!velocitySkew || !capabilities.enableSmoothScroll || !imgRef.current) {
      return;
    }

    const el = imgRef.current;
    const skewTo = gsap.quickTo(el, 'skewY', {
      duration: 0.3,
      ease: 'power3.out',
    });
    let lastDeg = 0;

    const tick = () => {
      const deg = clampSkew(scrollVelocityRef.current, 2.2);
      if (Math.abs(deg - lastDeg) > 0.02) {
        lastDeg = deg;
        skewTo(deg);
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      gsap.set(el, { clearProps: 'skewY' });
    };
  }, [velocitySkew, capabilities.enableSmoothScroll, scrollVelocityRef]);

  if (!src || failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#13161E] via-[#0B0D12] to-[#171C12] border border-white/10 flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-[#A3FF00]/10 border border-[#A3FF00]/30 flex items-center justify-center mb-3">
          <Layers className="w-5 h-5 text-[#A3FF00]" />
        </div>
        <span className="text-sm font-medium text-slate-300">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${aspectClass} w-full object-cover ${className}`}
    />
  );
}
