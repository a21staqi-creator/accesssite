import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpLeft,
  Globe,
  ShoppingCart,
  Bot,
  Shield,
  Coffee,
  Zap,
  Lock,
  Headphones,
  BadgeCheck,
} from 'lucide-react';
import {
  SERVICES_CATALOG,
  PORTFOLIO_ITEMS,
  TELEGRAM_SUPPORT_URL,
} from '../../data/platformData';
import { formatToman } from '../../utils/formatters';
import {
  computeHorizontalTravel,
  computeStackingCardTransform,
} from '../../utils/motionHelpers';
import { useNavigationTransition } from '../../context/NavigationContext';
import { AccessBrandLogo } from '../AccessBrandLogo';
import { ResilientImage } from '../ResilientImage';
import { MaskedHeadline } from '../MaskedHeadline';
import { AnimatedCounter } from '../AnimatedCounter';
import { Magnetic } from '../MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const CORE_FIVE_SLUGS = [
  'website',
  'ecommerce',
  'telegram-bot',
  'vpn',
  'cafe-menu',
];

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  website: Globe,
  ecommerce: ShoppingCart,
  'telegram-bot': Bot,
  vpn: Shield,
  'cafe-menu': Coffee,
};

const FLOATING_PARAGRAPHS = [
  {
    id: 'ed-1',
    kicker: '۰۱. مالکیت کامل کد و زیرساخت',
    text: 'هیچ پروژه ACCESS به پلتفرم‌های بسته قفل نمی‌شود؛ تمام ساختار فرانت‌اند و بک‌اند با کدنویسی استاندارد و قابل استقرار روی سرور اختصاصی شما تحویل داده می‌شود.',
  },
  {
    id: 'ed-2',
    kicker: '۰۲. مهندسی سرعت و نرخ تبدیل',
    text: 'از فشرده‌سازی دارایی‌ها تا طراحی دقیق جریان سفارش در موبایل و دسکتاپ، هر صفحه با تمرکز بر کاهش اصطکاک و افزایش فروش واقعی ساخته می‌شود.',
  },
  {
    id: 'ed-3',
    kicker: '۰۳. طراحی اختصاصی با هویت مدرن',
    text: 'تایپوگرافی دقیق فارسی، معماری بصری تاریک و جزئیات تعاملی هدفمند باعث می‌شود برند شما در نگاه اول از رقبا متمایز شود.',
  },
];

const TRUST_PILLARS = [
  {
    id: 'fast',
    title: 'سریع',
    desc: 'بارگذاری زیر یک ثانیه و معماری سبک برای موبایل و دسکتاپ',
    icon: Zap,
  },
  {
    id: 'secure',
    title: 'امن',
    desc: 'استانداردهای امنیتی چندلایه، رمزنگاری و محافظت از داده‌ها',
    icon: Lock,
  },
  {
    id: 'support',
    title: 'پشتیبانی حرفه‌ای',
    desc: 'پاسخ‌گویی مستقیم فنی و همراهی از مشاوره تا استقرار نهایی',
    icon: Headphones,
  },
  {
    id: 'reliable',
    title: 'قابل اعتماد',
    desc: 'تعهد زمانی شفاف، سورس تمیز و پایداری بلندمدت سرویس‌ها',
    icon: BadgeCheck,
  },
];

export function StackingServicesScene() {
  const containerRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { capabilities, prefersReducedMotion } = useNavigationTransition();

  const coreServices = SERVICES_CATALOG.filter((s) =>
    CORE_FIVE_SLUGS.includes(s.slug),
  );

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        const nextCard = cardRefs.current[index + 1];
        if (!card || !nextCard) return;

        ScrollTrigger.create({
          trigger: nextCard,
          start: 'top 72%',
          end: 'top 22%',
          scrub: 0.4,
          onUpdate: (self) => {
            const tr = computeStackingCardTransform(
              self.progress,
              capabilities.enableHeavyEffects,
            );
            card.style.transform = `scale(${tr.scale}) rotate(${tr.rotateZ}deg)`;
            card.style.opacity = String(tr.opacity);
            if (capabilities.enableHeavyEffects) {
              card.style.filter =
                self.progress > 0.08
                  ? `blur(${(self.progress * 1.8).toFixed(2)}px)`
                  : 'none';
            }
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      cardRefs.current.forEach((card) => {
        if (card) {
          card.style.transform = '';
          card.style.opacity = '';
          card.style.filter = '';
        }
      });
    };
  }, [capabilities.enableHeavyEffects, prefersReducedMotion]);

  return (
    <section
      id="scene-services"
      ref={containerRef}
      aria-labelledby="services-stack-heading"
      className="py-12 md:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#A3FF00]">
              ۰۱. سرویس‌های تخصصی ACCESS
            </p>
            <MaskedHeadline
              as="h2"
              lines={['کارت‌های یکپارچه برای راه‌اندازی کسب‌وکار دیجیتال']}
              className="text-2xl sm:text-3xl font-bold text-white"
            />
          </div>
          <Link
            to="/services/custom-dev"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-[#A3FF00] transition-colors whitespace-nowrap shrink-0"
          >
            <span>پروژه‌های کدنویسی اختصاصی</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-6">
          {coreServices.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.slug] || Globe;
            const topPx = 76 + idx * 14;
            return (
              <div
                key={service.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ top: `${topPx}px` }}
                className="sticky surface-card rounded-2xl p-6 sm:p-8 origin-top transition-colors hover:border-[#A3FF00]/45"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#141820] border border-white/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#A3FF00]" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono-num text-xs text-slate-500">
                          0{idx + 1}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                    <div className="text-left">
                      <div className="text-sm font-bold text-[#A3FF00] tabular-nums">
                        از {formatToman(service.startingPrice)}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {service.deliveryDays}
                      </div>
                    </div>
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold whitespace-nowrap shrink-0 hover:bg-[#BAFF40] transition-colors"
                    >
                      <span>مشاهده و سفارش</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Secondary Strip for Custom Dev & Domain Requests */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SERVICES_CATALOG.filter((s) => !CORE_FIVE_SLUGS.includes(s.slug)).map(
            (extra) => (
              <Link
                key={extra.slug}
                to={extra.path}
                className="surface-card-hover rounded-2xl p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-white">{extra.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{extra.shortDesc}</p>
                </div>
                <ArrowLeft className="w-4 h-4 text-[#A3FF00] shrink-0" />
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export function FloatingEditorialScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const paraRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { capabilities, prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      paraRefs.current.forEach((el) => {
        if (!el) return;

        // Progressive enhancement: clear entry & gentle exit shrink/fade
        gsap.fromTo(
          el,
          {
            scale: 0.94,
            opacity: 0.45,
            filter: capabilities.enableHeavyEffects ? 'blur(4px)' : 'none',
          },
          {
            scale: 1,
            opacity: 1,
            filter: 'none',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              end: 'top 42%',
              scrub: 0.5,
            },
          },
        );

        gsap.to(el, {
          scale: 0.92,
          opacity: 0.3,
          filter: capabilities.enableHeavyEffects ? 'blur(3px)' : 'none',
          ease: 'power2.in',
          scrollTrigger: {
            trigger: el,
            start: 'bottom 34%',
            end: 'bottom 4%',
            scrub: 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [capabilities.enableHeavyEffects, prefersReducedMotion]);

  return (
    <section
      id="scene-manifesto"
      ref={sectionRef}
      aria-label="فلسفه مهندسی ACCESS"
      className="py-12 md:py-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {FLOATING_PARAGRAPHS.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              paraRefs.current[idx] = el;
            }}
            className="surface-card rounded-3xl p-7 sm:p-10 space-y-3"
          >
            <p className="text-xs font-semibold text-[#A3FF00]">{item.kicker}</p>
            <p className="text-lg sm:text-2xl font-bold text-white leading-[1.7]">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PortfolioHorizontalScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { capabilities, prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !capabilities.enablePinnedDesktopScroll ||
      !sectionRef.current ||
      !trackRef.current
    ) {
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track) return;

        const getTravel = () =>
          computeHorizontalTravel(track.scrollWidth, window.innerWidth - 96);

        const cards = track.querySelectorAll('.portfolio-3d-card');
        const innerImgs = track.querySelectorAll('.portfolio-parallax-img');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84px',
            end: () => `+=${Math.max(850, getTravel())}`,
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        tl.to(track, { x: () => getTravel(), ease: 'none' }, 0);
        tl.fromTo(
          cards,
          { rotateY: -4 },
          { rotateY: 4, ease: 'none' },
          0,
        );
        tl.fromTo(
          innerImgs,
          { xPercent: -5 },
          { xPercent: 5, ease: 'none' },
          0,
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [capabilities.enablePinnedDesktopScroll, prefersReducedMotion]);

  return (
    <section
      id="scene-portfolio"
      ref={sectionRef}
      aria-labelledby="portfolio-heading"
      className="overflow-hidden py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#A3FF00]">
              ۰۲. نمونه‌کارهای منتخب
            </p>
            <MaskedHeadline
              as="h2"
              lines={['نتایج واقعی در وب‌سایت، فروشگاه و اتوماسیون']}
              className="text-2xl sm:text-3xl font-bold text-white"
            />
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-[#A3FF00] transition-colors whitespace-nowrap shrink-0"
          >
            <span>مشاهده همه نمونه‌کارها</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          style={{ perspective: '1000px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:w-max gap-6 will-change-transform"
        >
          {PORTFOLIO_ITEMS.map((item) => (
            <Link
              key={item.id}
              to="/portfolio"
              className="portfolio-3d-card group surface-card-hover rounded-2xl overflow-hidden flex flex-col lg:w-[400px] shrink-0"
            >
              <div className="overflow-hidden">
                <div className="portfolio-parallax-img">
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    aspectClass="aspect-[4/3]"
                    className="scale-[1.08] group-hover:scale-[1.11] transition-transform duration-300"
                    velocitySkew
                  />
                </div>
              </div>
              <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#A3FF00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 text-xs font-semibold text-[#A3FF00]">
                  {item.metric}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustMetricsScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [litCount, setLitCount] = useState(1);
  const { prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion) {
      setLitCount(TRUST_PILLARS.length);
      return;
    }
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 78%',
      end: 'bottom 60%',
      onUpdate: (self) => {
        const active = Math.max(
          1,
          Math.min(
            TRUST_PILLARS.length,
            Math.ceil(self.progress * TRUST_PILLARS.length),
          ),
        );
        setLitCount(active);
      },
    });

    return () => st.kill();
  }, [prefersReducedMotion]);

  return (
    <section
      id="scene-trust"
      ref={sectionRef}
      aria-label="اعداد و شاخص‌های اعتماد ACCESS"
      className="border-y border-white/10 bg-[#070908] py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Scroll-Triggered Numeric Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#A3FF00] tabular-nums">
              <AnimatedCounter end={99.9} decimals={1} suffix="٪" />
            </div>
            <div className="text-sm font-semibold text-white">
              پایداری سرورها و سرویس‌ها
            </div>
            <div className="text-xs text-slate-400">میانگین ۱۲ ماه گذشته</div>
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#A3FF00] tabular-nums">
              <AnimatedCounter end={420} suffix="+" />
            </div>
            <div className="text-sm font-semibold text-white">
              پروژه تحویل‌شده موفق
            </div>
            <div className="text-xs text-slate-400">سایت، فروشگاه و ربات</div>
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#A3FF00] tabular-nums">
              <AnimatedCounter end={4.9} decimals={1} suffix=" / ۵" />
            </div>
            <div className="text-sm font-semibold text-white">
              رضایت مشتریان تجاری
            </div>
            <div className="text-xs text-slate-400">بر اساس نظرسنجی تحویل</div>
          </div>

          <div className="space-y-1.5">
            <div className="text-3xl sm:text-4xl font-extrabold text-[#A3FF00] tabular-nums">
              <AnimatedCounter end={24} prefix="زیر " suffix=" ساعت" />
            </div>
            <div className="text-sm font-semibold text-white">
              پاسخ‌گویی تیم فنی
            </div>
            <div className="text-xs text-slate-400">از طریق تیکت و تلگرام</div>
          </div>
        </div>

        {/* Four Sequential Scroll-Lit Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isLit = idx < litCount;
            return (
              <div
                key={pillar.id}
                className={`rounded-2xl p-5 border transition-all duration-300 ${
                  isLit
                    ? 'bg-[#10150D] border-[#A3FF00]/60 opacity-100'
                    : 'bg-[#0C0E13] border-white/10 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      isLit
                        ? 'bg-[#A3FF00]/15 border-[#A3FF00]/45 text-[#A3FF00]'
                        : 'bg-[#14171F] border-white/10 text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono-num text-xs text-slate-500">
                    0{idx + 1}
                  </span>
                </div>
                <h3
                  className={`text-base font-bold transition-colors ${
                    isLit ? 'text-[#A3FF00]' : 'text-white'
                  }`}
                >
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinaleScene() {
  const finaleRef = useRef<HTMLElement | null>(null);
  const iconWrapRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useNavigationTransition();

  useEffect(() => {
    if (prefersReducedMotion || !finaleRef.current || !iconWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(iconWrapRef.current, {
        scale: 0.72,
        opacity: 0.25,
        y: 28,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: finaleRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, finaleRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="scene-finale"
      ref={finaleRef}
      aria-label="شروع همکاری با ACCESS"
      className="py-12 md:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="surface-card rounded-3xl p-8 sm:p-14 bg-gradient-to-b from-[#0E130B] via-[#0A0C10] to-[#050505] space-y-8">
          <div
            ref={iconWrapRef}
            dir="ltr"
            style={{ direction: 'ltr' }}
            className="mx-auto w-28 sm:w-36"
          >
            <AccessBrandLogo variant="icon" className="w-full h-auto" />
          </div>

          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="font-display-en text-xs tracking-[0.24em] text-[#A3FF00]">
              CONNECT · BUILD · BEYOND
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              آماده‌اید پروژه بعدی خود را با استاندارد ACCESS بسازید؟
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              سفارش خود را مستقیماً ثبت کنید یا برای مشاوره فنی سریع با کارشناسان
              ما در تلگرام گفتگو کنید.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <Link
                to="/services/website"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#A3FF00] text-[#050505] text-sm font-bold lime-glow-btn whitespace-nowrap shrink-0"
              >
                <span>ثبت سفارش آنلاین</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.22}>
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 bg-[#050505] text-slate-100 text-sm font-semibold hover:border-[#A3FF00]/50 hover:text-[#A3FF00] transition-colors whitespace-nowrap shrink-0"
              >
                <span>مشاوره مستقیم تلگرام</span>
                <ArrowUpLeft className="w-4 h-4 text-[#A3FF00]" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
