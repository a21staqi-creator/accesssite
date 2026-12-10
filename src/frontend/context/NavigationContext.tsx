import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from 'react';
import {
  useLocation,
  useNavigate,
  type Location,
} from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AccessBrandLogo } from '../components/AccessBrandLogo';
import {
  detectMotionCapabilities,
  type MotionCapabilities,
} from '../utils/motionHelpers';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface NavigationContextValue {
  navigateWithTransition: (to: string) => void;
  displayedLocation: Location;
  pageViewportRef: React.MutableRefObject<HTMLElement | null>;
  scrollVelocityRef: React.MutableRefObject<number>;
  scrollProgressRef: React.MutableRefObject<number>;
  lenisRef: React.MutableRefObject<Lenis | null>;
  isTransitioning: boolean;
  prefersReducedMotion: boolean;
  capabilities: MotionCapabilities;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

// 6 staggered black & neon-lime curtain columns
const CURTAIN_COLUMNS = [
  { bg: '#050505', accent: false },
  { bg: '#0C1208', accent: true },
  { bg: '#050505', accent: false },
  { bg: '#10170A', accent: true },
  { bg: '#050505', accent: false },
  { bg: '#0C1208', accent: true },
];

async function waitForViewportImages(
  container: HTMLElement | null,
  timeoutMs = 260,
): Promise<void> {
  if (!container) return;
  const imgs = Array.from(container.querySelectorAll('img')).filter(
    (img) => !img.complete && img.loading !== 'lazy',
  );
  if (imgs.length === 0) return;

  await Promise.race([
    Promise.all(
      imgs.map(
        (img) =>
          new Promise<void>((resolve) => {
            img.addEventListener('load', () => resolve(), { once: true });
            img.addEventListener('error', () => resolve(), { once: true });
          }),
      ),
    ),
    new Promise<void>((resolve) => window.setTimeout(resolve, timeoutMs)),
  ]);
}

export function NavigationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const scrollVelocityRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const pageViewportRef = useRef<HTMLElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);

  const [displayedLocation, setDisplayedLocation] = useState<Location>(location);
  const displayedLocationRef = useRef<Location>(location);
  const transitionTokenRef = useRef(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [curtainLogoKey, setCurtainLogoKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [finePointer, setFinePointer] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches
      : false,
  );
  const [hoverCapable, setHoverCapable] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover)').matches
      : false,
  );
  const [hardwareConcurrency, setHardwareConcurrency] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 8,
  );

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqFine = window.matchMedia('(pointer: fine)');
    const mqHover = window.matchMedia('(hover: hover)');

    const syncFlags = () => {
      setPrefersReducedMotion(mqReduce.matches);
      setFinePointer(mqFine.matches);
      setHoverCapable(mqHover.matches);
      setHardwareConcurrency(navigator.hardwareConcurrency || 4);
    };

    syncFlags();
    mqReduce.addEventListener('change', syncFlags);
    mqFine.addEventListener('change', syncFlags);
    mqHover.addEventListener('change', syncFlags);

    return () => {
      mqReduce.removeEventListener('change', syncFlags);
      mqFine.removeEventListener('change', syncFlags);
      mqHover.removeEventListener('change', syncFlags);
    };
  }, []);

  const capabilities = useMemo(
    () =>
      detectMotionCapabilities({
        finePointer,
        hoverCapable,
        hardwareConcurrency,
        prefersReducedMotion,
      }),
    [finePointer, hoverCapable, hardwareConcurrency, prefersReducedMotion],
  );

  // Smooth scrolling ONLY on desktop fine-pointer devices; touch stays native (syncTouch: false)
  useEffect(() => {
    if (!capabilities.enableSmoothScroll) {
      lenisRef.current = null;
      let lastY = window.scrollY;
      let lastTime = performance.now();

      const onNativeScroll = () => {
        const now = performance.now();
        const dt = Math.max(16, now - lastTime);
        const y = window.scrollY;
        const maxH =
          document.documentElement.scrollHeight - window.innerHeight;
        scrollVelocityRef.current = ((y - lastY) / dt) * 16;
        scrollProgressRef.current = maxH > 0 ? y / maxH : 0;
        lastY = y;
        lastTime = now;
        ScrollTrigger.update();
      };

      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.0,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity: number; progress: number }) => {
      scrollVelocityRef.current = e.velocity || 0;
      scrollProgressRef.current = e.progress || 0;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [capabilities.enableSmoothScroll]);

  const hardResetScroll = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    scrollVelocityRef.current = 0;
    scrollProgressRef.current = 0;
  }, []);

  const scrollToHash = useCallback(
    (hash: string, forceImmediate = false) => {
      if (!hash || hash.length < 2) return;
      const targetId = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(targetId);
      if (!el) return;

      ScrollTrigger.refresh();
      const targetY = Math.max(
        0,
        Math.round(el.getBoundingClientRect().top + window.scrollY - 72),
      );

      const immediate = forceImmediate || prefersReducedMotion;
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(targetY, {
          immediate,
          force: true,
        });
      }
      if (immediate) {
        window.scrollTo(0, targetY);
        document.documentElement.scrollTop = targetY;
      } else if (!lenisRef.current) {
        window.scrollTo({
          top: targetY,
          behavior: 'smooth',
        });
      }
    },
    [prefersReducedMotion],
  );

  // Unified route transition engine: handles BOTH SPA clicks and browser Back/Forward (popstate)
  useEffect(() => {
    const prev = displayedLocationRef.current;
    const isSamePage =
      location.pathname === prev.pathname && location.search === prev.search;

    if (isSamePage) {
      displayedLocationRef.current = location;
      setDisplayedLocation(location);
      if (location.hash) {
        window.setTimeout(() => scrollToHash(location.hash), 60);
      }
      return;
    }

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
      activeTimelineRef.current = null;
    }

    const token = ++transitionTokenRef.current;

    if (prefersReducedMotion || !curtainRef.current) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      hardResetScroll();
      displayedLocationRef.current = location;
      setDisplayedLocation(location);
      window.requestAnimationFrame(() => {
        hardResetScroll();
        ScrollTrigger.refresh(true);
        lenisRef.current?.resize();
        if (location.hash) scrollToHash(location.hash);
      });
      return;
    }

    setIsTransitioning(true);
    setCurtainLogoKey((k) => k + 1);

    const curtain = curtainRef.current;
    const cols = curtain.querySelectorAll('.curtain-col');
    const logoWrap = curtain.querySelector('.curtain-logo');
    const pageEl = pageViewportRef.current;

    const coverTl = gsap.timeline();
    activeTimelineRef.current = coverTl;

    if (pageEl) {
      coverTl.to(
        pageEl,
        { opacity: 0.45, scale: 0.985, duration: 0.2, ease: 'power2.in' },
        0,
      );
    }

    coverTl
      .set(curtain, { pointerEvents: 'auto', visibility: 'visible' }, 0)
      .set(cols, { yPercent: 100 }, 0)
      .set(logoWrap, { opacity: 0, scale: 0.9 }, 0)
      .to(
        cols,
        {
          yPercent: 0,
          duration: 0.3,
          stagger: 0.032,
          ease: 'power3.inOut',
        },
        0,
      )
      .to(
        logoWrap,
        {
          opacity: 1,
          scale: 1,
          duration: 0.18,
          ease: 'power2.out',
        },
        '-=0.12',
      );

    coverTl.then(async () => {
      if (transitionTokenRef.current !== token) return;

      // Step 2: While 100% covered: kill triggers, reset scroll to 0 BEFORE mounting new page
      ScrollTrigger.getAll().forEach((t) => t.kill());
      hardResetScroll();
      displayedLocationRef.current = location;
      setDisplayedLocation(location);

      // Give React 2 frames to unmount old page contexts & mount new page DOM
      await new Promise<void>((r) =>
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => r())),
      );
      if (transitionTokenRef.current !== token) return;

      // Remove any leftover orphan pin-spacer wrappers if any persisted
      document.querySelectorAll('.pin-spacer').forEach((spacer) => {
        const parent = spacer.parentNode;
        if (!parent) return;
        while (spacer.firstChild) {
          parent.insertBefore(spacer.firstChild, spacer);
        }
        parent.removeChild(spacer);
      });

      hardResetScroll();

      // Step 3: Wait for eager images, then refresh ScrollTrigger cleanly
      await waitForViewportImages(pageViewportRef.current);
      if (transitionTokenRef.current !== token) return;
      ScrollTrigger.refresh(true);
      lenisRef.current?.resize();
      if (location.hash) {
        scrollToHash(location.hash, true);
      }

      // Step 4: Slide 6 columns up & away to reveal new page with stagger
      const revealTl = gsap.timeline({
        onComplete: () => {
          if (transitionTokenRef.current !== token) return;
          gsap.set(curtain, { pointerEvents: 'none', visibility: 'hidden' });
          setIsTransitioning(false);
          if (pageViewportRef.current) {
            gsap.set(pageViewportRef.current, { clearProps: 'transform,opacity' });
          }
          ScrollTrigger.refresh();
          lenisRef.current?.resize();
          if (location.hash) {
            scrollToHash(location.hash, true);
          }
        },
      });
      activeTimelineRef.current = revealTl;

      revealTl
        .to(logoWrap, {
          opacity: 0,
          scale: 0.92,
          duration: 0.15,
          ease: 'power2.in',
        })
        .to(
          cols,
          {
            yPercent: -100,
            duration: 0.34,
            stagger: 0.032,
            ease: 'power3.inOut',
          },
          '-=0.05',
        );

      if (pageViewportRef.current) {
        revealTl.fromTo(
          pageViewportRef.current,
          { opacity: 0.35, scale: 1.01, y: 12 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.36,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.26',
        );
      }

      revealTl.set(curtain, {
        pointerEvents: 'none',
        visibility: 'hidden',
      });
    });
  }, [
    hardResetScroll,
    location,
    prefersReducedMotion,
    scrollToHash,
  ]);

  const navigateWithTransition = useCallback(
    (to: string) => {
      const targetUrl = to.startsWith('/') ? to : `/${to}`;
      const [pathAndQuery, hashPart] = targetUrl.split('#');
      const [targetPath, targetQuery = ''] = pathAndQuery.split('?');
      const currentQuery = location.search.startsWith('?')
        ? location.search.slice(1)
        : location.search;

      if (targetPath === location.pathname && targetQuery === currentQuery) {
        if (hashPart) {
          navigate(targetUrl);
          scrollToHash(`#${hashPart}`);
        } else if (lenisRef.current) {
          lenisRef.current.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      navigate(targetUrl);
    },
    [location.pathname, location.search, navigate, scrollToHash],
  );

  // Global SPA link interceptor for internal links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return;
      }

      if (href.startsWith('#')) {
        e.preventDefault();
        scrollToHash(href);
        return;
      }

      e.preventDefault();
      navigateWithTransition(href);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [navigateWithTransition, scrollToHash]);

  return (
    <NavigationContext.Provider
      value={{
        navigateWithTransition,
        displayedLocation,
        pageViewportRef,
        scrollVelocityRef,
        scrollProgressRef,
        lenisRef,
        isTransitioning,
        prefersReducedMotion,
        capabilities,
      }}
    >
      {children}

      {/* 6-Column Black & Lime Page Transition Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ visibility: 'hidden' }}
        className="fixed inset-0 dvh-screen z-[90] pointer-events-none grid grid-cols-6 overflow-hidden"
      >
        {CURTAIN_COLUMNS.map((col, idx) => (
          <div
            key={idx}
            style={{ backgroundColor: col.bg }}
            className={`curtain-col h-full w-full relative ${
              col.accent
                ? 'border-x border-[#A3FF00]/25'
                : 'border-x border-white/[0.04]'
            }`}
          >
            {col.accent && (
              <div className="absolute top-0 inset-x-0 h-[3px] bg-[#A3FF00] shadow-[0_0_14px_#A3FF00]" />
            )}
          </div>
        ))}
        <div className="curtain-logo fixed inset-0 flex items-center justify-center pointer-events-none">
          <div dir="ltr" style={{ direction: 'ltr' }} className="w-28 sm:w-36">
            <AccessBrandLogo
              key={curtainLogoKey}
              variant="icon"
              priority
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </NavigationContext.Provider>
  );
}

export function useNavigationTransition() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error(
      'useNavigationTransition must be used within NavigationProvider',
    );
  }
  return ctx;
}
