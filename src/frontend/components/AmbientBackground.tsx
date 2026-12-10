import React, { useEffect, useRef } from 'react';
import { useNavigationTransition } from '../context/NavigationContext';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { capabilities } = useNavigationTransition();

  useEffect(() => {
    if (!capabilities.enableHeavyEffects) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const count = Math.min(28, Math.floor((width * height) / 56000));
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: idx % 5 === 0 ? 1.8 : 1.1,
      lime: idx % 5 === 0,
    }));

    let lastFrame = 0;
    const draw = (now: number) => {
      animId = window.requestAnimationFrame(draw);
      if (now - lastFrame < 42) return;
      lastFrame = now;

      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.lime
          ? 'rgba(182, 255, 43, 0.28)'
          : 'rgba(203, 213, 225, 0.14)';
        ctx.fill();
      }
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [capabilities.enableHeavyEffects]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #cbd5e1 1px, transparent 1px), linear-gradient(to bottom, #cbd5e1 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      {/* Lightweight radial ambient glows without heavy blur-[120px] on mobile */}
      <div
        className="absolute -top-48 right-1/4 w-[520px] h-[520px] rounded-full opacity-[0.09]"
        style={{
          background:
            'radial-gradient(circle, rgba(163,255,0,0.6) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute top-1/2 -left-40 w-[460px] h-[460px] rounded-full opacity-[0.07]"
        style={{
          background:
            'radial-gradient(circle, rgba(148,163,184,0.5) 0%, transparent 65%)',
        }}
      />
      {capabilities.enableHeavyEffects && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      )}
    </div>
  );
}
