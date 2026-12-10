import React from 'react';
import { Logo } from './Logo';

export function BrandSplashLoader() {
  return (
    <div
      role="status"
      aria-label="در حال بارگذاری پلتفرم ACCESS"
      className="fixed inset-0 z-[100] bg-[#070709] flex flex-col items-center justify-center gap-6"
    >
      <div className="animate-pulse">
        <Logo size="lg" />
      </div>
      <div className="w-44 h-1 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full w-1/2 bg-[#B6FF2B] rounded-full animate-[skeleton-shimmer_1.1s_infinite_linear]" />
      </div>
      <p className="font-display-en text-xs tracking-[0.26em] text-slate-400">
        CONNECT · BUILD · BEYOND
      </p>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8" aria-busy="true">
      <div className="space-y-4 max-w-2xl">
        <div className="h-4 w-32 rounded skeleton-line" />
        <div className="h-10 w-3/4 rounded-lg skeleton-line" />
        <div className="h-5 w-full rounded skeleton-line" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="surface-card rounded-2xl p-6 space-y-4"
          >
            <div className="h-40 w-full rounded-xl skeleton-line" />
            <div className="h-5 w-2/3 rounded skeleton-line" />
            <div className="h-4 w-full rounded skeleton-line" />
            <div className="h-10 w-full rounded-xl skeleton-line" />
          </div>
        ))}
      </div>
    </div>
  );
}
