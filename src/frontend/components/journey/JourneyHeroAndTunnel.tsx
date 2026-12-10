import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { AccessBrandLogo } from '../AccessBrandLogo';
import { WebGLChevronTunnel } from './WebGLChevronTunnel';
import { Magnetic } from '../MagneticButton';
import { BRAND_PILLARS } from '../../data/platformData';
import { computeHeroMouseTilt } from '../../utils/motionHelpers';
import { useNavigationTransition } from '../../context/NavigationContext';

gsap.registerPlugin(ScrollTrigger);

const SLOGAN_LINE_1 = ['دنیای', 'دیجیتال،'];
const SLOGAN_LINE_2 = ['در', 'دستان', 'شما...'];

export function JourneyHeroAndTunnel() {
  const portalTrackRef = useRef<HTMLElement | null>(null);
  const stickyStageRef = useRef<HTMLDivElement | null>(null);
  const heroTiltRef = useRef<HTMLDivElement | null>(null);
  const logoPortalRef = useRef<HTMLDivElement | null>(null);
  const heroCueRef = useRef<HTMLDivElement | null>(null);

  const tunnelBackdropRef = useRef<HTMLDivElement | null>(null);
  const tunnelOverlayRef = useRef<HTMLDivElement | null>(null);
  const wordLine1Ref = useRef<HTMLSpanElement | null>(null);
  const wordLine2Ref = useRef<HTMLSpanElement | null>(null);
  const tunnelSubRef = useRef<HTMLDivElement | null>(null);

  const tunnelProgressRef = useRef(0);
  const tunnelActiveRef = useRef(false);

  const { capabilities, prefersReducedMotion } = useNavigationTransition();

  // Desktop-only 3D perspective mouse tilt on hero logo
  useEffect(() => {
    if (!capabilities.enableTilt || !heroTiltRef.current || prefersReducedMotion) {
      return;
    }

    const el = heroTiltRef.current;
    gsap.set(el, { transformPerspective: 1000 });
    const rxTo = gsap.quickTo(el, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const ryTo = gsap.quickTo(el, 'rotationY', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      if (tunnelProgressRef.current > 0.12) {
        rxTo(0);
        ryTo(0);
        return;
      }
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      const { rotateX, rotateY } = computeHeroMouseTilt(nx, ny, 7);
      rxTo(rotateX);
      ryTo(rotateY);
    };

    const onLeave = () => {
      rxTo(0);
      ryTo(0);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [capabilities.enableTilt, prefersReducedMotion]);

  // Pinned ~5 screen zoom into arch mouth + WebGL tunnel + masked slogan
  useEffect(() => {
    if (prefersReducedMotion || !portalTrackRef.current) return;

    const mm = gsap.matchMedia(portalTrackRef);
    const words1 = wordLine1Ref.current?.querySelectorAll('.word-mask-inner') || [];
    const words2 = wordLine2Ref.current?.querySelectorAll('.word-mask-inner') || [];

    const buildScrollTimeline = (tl: gsap.core.Timeline) => {
      // 0 -> 0.34: Zoom camera into the arch mouth of access-logo-full.png
      if (logoPortalRef.current) {
        tl.fromTo(
          logoPortalRef.current,
          { scale: 1, opacity: 1 },
          {
            scale: 11.5,
            opacity: 0,
            ease: 'power2.in',
            duration: 0.34,
          },
          0,
        );
      }

      if (heroCueRef.current) {
        tl.to(
          heroCueRef.current,
          { opacity: 0, y: 16, duration: 0.14, ease: 'power2.in' },
          0,
        );
      }

      // 0.06 -> 0.24: Reveal WebGL Chevron Tunnel behind logo
      if (tunnelBackdropRef.current) {
        tl.fromTo(
          tunnelBackdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, ease: 'power1.out' },
          0.06,
        );
      }

      // 0.36 -> 0.90: Reveal Tunnel Headline & CTA with bottom mask
      if (tunnelOverlayRef.current) {
        tl.fromTo(
          tunnelOverlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.14, ease: 'power1.out' },
          0.36,
        );
      }

      if (words1.length > 0) {
        tl.fromTo(
          words1,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.04,
            duration: 0.16,
            ease: 'power3.out',
          },
          0.38,
        );
      }

      if (words2.length > 0) {
        tl.fromTo(
          words2,
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.04,
            duration: 0.18,
            ease: 'power3.out',
          },
          0.48,
        );
      }

      if (tunnelSubRef.current) {
        tl.fromTo(
          tunnelSubRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.2, ease: 'power2.out' },
          0.58,
        );
      }

      // Keep timeline alive to 1.0 so tunnel z-motion continues cleanly
      tl.to({}, { duration: 0.22 }, 0.78);
    };

    // Desktop: Pinned ~5 screen heights (4.5x viewport height)
    mm.add('(min-width: 1024px)', () => {
      if (!capabilities.enablePinnedDesktopScroll || !stickyStageRef.current) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: portalTrackRef.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 4.5)}`,
          pin: stickyStageRef.current,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            tunnelProgressRef.current = self.progress;
            tunnelActiveRef.current = self.isActive && self.progress > 0.02;
            if (tunnelOverlayRef.current) {
              tunnelOverlayRef.current.style.pointerEvents =
                self.progress >= 0.36 ? 'auto' : 'none';
            }
          },
        },
      });
      buildScrollTimeline(tl);
    });

    // Touch / Mobile: CSS sticky top-0 inside tall track (zero ScrollTrigger pin jitter)
    mm.add('(max-width: 1023px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: portalTrackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: (self) => {
            tunnelProgressRef.current = self.progress;
            tunnelActiveRef.current = self.isActive && self.progress > 0.02;
            if (tunnelOverlayRef.current) {
              tunnelOverlayRef.current.style.pointerEvents =
                self.progress >= 0.36 ? 'auto' : 'none';
            }
          },
        },
      });
      buildScrollTimeline(tl);
    });

    return () => {
      mm.revert();
    };
  }, [capabilities.enablePinnedDesktopScroll, prefersReducedMotion]);

  return (
    <>
      {/* Scene 2 (Hero) + Scene 3 (Pinned Zoom into Arch Mouth + WebGL Chevron Tunnel) */}
      <section
        id="scene-hero"
        ref={portalTrackRef}
        aria-label="ورود به دنیای ACCESS"
        className={`-mt-14 lg:-mt-16 relative ${
          prefersReducedMotion ? '' : 'min-h-[340svh] lg:min-h-0'
        }`}
      >
        <div
          ref={stickyStageRef}
          className={`${
            prefersReducedMotion
              ? 'svh-screen w-full flex flex-col items-center justify-center gap-12 py-24'
              : 'sticky top-0 lg:static svh-screen w-full grid place-items-center'
          } overflow-hidden bg-[#050505]`}
        >
          {/* Raw WebGL Fragment Shader Tunnel Layer (or gradient fallback) */}
          <div
            ref={tunnelBackdropRef}
            style={{ opacity: prefersReducedMotion ? 1 : 0 }}
            className="absolute inset-0 z-0 will-change-opacity"
          >
            <WebGLChevronTunnel
              progressRef={tunnelProgressRef}
              activeRef={tunnelActiveRef}
            />
          </div>

          {/* Scene 2 Hero Logo: Dead-Center with Periodic Masked Sheen + 3D Mouse Tilt */}
          <div
            dir="ltr"
            style={{ direction: 'ltr', perspective: '1000px' }}
            className="col-start-1 row-start-1 relative z-20 m-0 p-0 w-[clamp(220px,60vw,560px)]"
          >
            <div
              ref={logoPortalRef}
              style={{ transformOrigin: '50% 36%' }}
              className="w-full will-change-transform"
            >
              <div
                ref={heroTiltRef}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative w-full will-change-transform"
              >
                <AccessBrandLogo
                  variant="full"
                  animated
                  priority
                  className="w-full h-auto m-0 p-0"
                />

                {/* Periodic Light Sheen Masked Exactly to /access-logo-full.png */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{
                      WebkitMaskImage: "url('/access-logo-full.png')",
                      maskImage: "url('/access-logo-full.png')",
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                    }}
                  >
                    <div
                      className="hero-sheen-beam absolute inset-y-0 w-1/3"
                      style={{
                        background:
                          'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.42) 45%, rgba(163,255,0,0.58) 55%, transparent 100%)',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Scene 3 Tunnel Overlay Slogan & CTA */}
          <div
            id="scene-tunnel"
            ref={tunnelOverlayRef}
            style={{
              opacity: prefersReducedMotion ? 1 : 0,
              pointerEvents: prefersReducedMotion ? 'auto' : 'none',
            }}
            className="col-start-1 row-start-1 relative z-10 max-w-5xl mx-auto px-6 py-10 sm:px-12 sm:py-12 text-center space-y-6 bg-[radial-gradient(closest-side_at_center,rgba(5,5,5,0.84)_0%,rgba(5,5,5,0.48)_55%,transparent_100%)]"
          >
            <p className="font-display-en text-xs tracking-[0.26em] text-[#A3FF00]">
              CONNECT · BUILD · BEYOND
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.35] space-y-2">
              <span
                ref={wordLine1Ref}
                className="flex flex-wrap items-center justify-center gap-x-3"
              >
                {SLOGAN_LINE_1.map((word, idx) => (
                  <span key={idx} className="inline-block overflow-hidden pb-1">
                    <span className="word-mask-inner inline-block text-white">
                      {word}
                    </span>
                  </span>
                ))}
              </span>
              <span
                ref={wordLine2Ref}
                className="flex flex-wrap items-center justify-center gap-x-3"
              >
                {SLOGAN_LINE_2.map((word, idx) => (
                  <span key={idx} className="inline-block overflow-hidden pb-1">
                    <span className="word-mask-inner inline-block text-[#A3FF00]">
                      {word}
                    </span>
                  </span>
                ))}
              </span>
            </h1>

            <div ref={tunnelSubRef} className="space-y-6">
              <p className="text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
                از معماری وب‌سایت و فروشگاه آنلاین تا ربات‌های تلگرام، منوی دیجیتال
                کافه و سرویس‌های شبکه — همه با استاندارد مهندسی اختصاصی در یک پلتفرم.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Magnetic>
                  <Link
                    to="/services/website"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#A3FF00] text-[#050505] text-sm font-bold lime-glow-btn whitespace-nowrap shrink-0"
                  >
                    <span>شروع سفارش پروژه</span>
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </Magnetic>
                <Magnetic strength={0.18}>
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 bg-[#0F1116] text-slate-100 text-sm font-semibold hover:border-[#A3FF00]/50 hover:text-[#A3FF00] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>مشاهده تعرفه‌ها</span>
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Scroll Entrance Cue */}
          <div
            ref={heroCueRef}
            className="absolute bottom-20 lg:bottom-8 inset-x-0 z-20 flex flex-col items-center gap-2 pointer-events-none"
          >
            <span className="text-xs font-medium text-slate-400">
              برای ورود به دنیای ACCESS اسکرول کنید
            </span>
            <ChevronDown className="w-4 h-4 text-[#A3FF00] animate-bounce" />
          </div>
        </div>
      </section>

      {/* Four Brand Pillars Band after Exiting the Tunnel */}
      <section aria-label="چهار ستون اصلی برند ACCESS" className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BRAND_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display-en text-sm font-bold text-[#A3FF00]">
                    {pillar.enTitle}
                  </span>
                  <span className="font-mono-num text-xs text-slate-500">
                    0{idx + 1}
                  </span>
                </div>
                <h2 className="text-sm font-bold text-white">{pillar.faTitle}</h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
