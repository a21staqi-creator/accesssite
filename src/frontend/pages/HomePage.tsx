import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VelocityMarquee } from '../components/VelocityMarquee';
import { JourneyHeroAndTunnel } from '../components/journey/JourneyHeroAndTunnel';
import {
  StackingServicesScene,
  FloatingEditorialScene,
  PortfolioHorizontalScene,
  TrustMetricsScene,
  FinaleScene,
} from '../components/journey/JourneyStorySections';
import { useNavigationTransition } from '../context/NavigationContext';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const limeAtmosphereRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion || !limeAtmosphereRef.current) return;

    const ctx = gsap.context(() => {
      // Pure GPU opacity shift on fixed radial tint across scroll journey
      gsap.fromTo(
        limeAtmosphereRef.current,
        { opacity: 0.04 },
        {
          opacity: 0.16,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: '15% top',
            end: '75% bottom',
            scrub: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle Scroll-Linked Ambient Light Shift (compositor opacity only) */}
      <div
        ref={limeAtmosphereRef}
        aria-hidden="true"
        style={{
          opacity: 0.06,
          background:
            'radial-gradient(circle at 50% 35%, rgba(163, 255, 0, 0.35) 0%, transparent 65%)',
        }}
        className="pointer-events-none fixed inset-0 -z-10"
      />

      {/* Scene 1 (Hero Portal) & Scene 2 (Depth Tunnel + Masked Slogan) */}
      <JourneyHeroAndTunnel />

      {/* Scene 3: Sticky Stacking Service Cards */}
      <StackingServicesScene />

      {/* Scene 4: Floating Editorial Paragraphs */}
      <FloatingEditorialScene />

      {/* Scene 5: Pinned Horizontal 3D Portfolio (Desktop) / Vertical (Mobile) */}
      <PortfolioHorizontalScene />

      {/* Scene 6: Scroll-Triggered Counters & 4 Sequential Lit Features */}
      <TrustMetricsScene />

      {/* Scene 7: Velocity-Reactive Brand Marquee */}
      <div className="my-12 md:my-16">
        <VelocityMarquee />
      </div>

      {/* Scene 8: Large Glowing ACCESS Icon & Magnetic CTA Finale */}
      <FinaleScene />
    </div>
  );
}
