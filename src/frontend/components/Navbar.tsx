import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ChevronDown,
  Menu,
  X,
  ShoppingBag,
  ArrowUpLeft,
  Globe,
  ShoppingCart,
  Bot,
  Shield,
  Coffee,
  Code2,
  Server,
} from 'lucide-react';
import { Logo } from './Logo';
import { SERVICES_CATALOG, TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { useCart } from '../context/CartContext';
import { formatToman } from '../utils/formatters';
import { Magnetic } from './MagneticButton';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  website: Globe,
  ecommerce: ShoppingCart,
  'telegram-bot': Bot,
  vpn: Shield,
  'cafe-menu': Coffee,
  'custom-dev': Code2,
  'domain-host': Server,
};

export function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const { itemCount } = useCart();

  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isHome = location.pathname === '/';
  const isServices = megaOpen || location.pathname.startsWith('/services');
  const isPricing = location.pathname === '/pricing';
  const isPortfolio = location.pathname === '/portfolio';
  const isContact = location.pathname === '/contact';

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#050505]/95 lg:bg-[#050505]/85 lg:backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" aria-label="صفحه اصلی ACCESS" className="shrink-0">
            <Logo size="md" variant="header" />
          </Link>

          {/* Zone 2: Desktop Navigation Links with Morphing Active Indicator */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <Link
              to="/"
              className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#A3FF00] ${
                isHome ? 'text-[#A3FF00]' : 'text-slate-300'
              }`}
            >
              <span>خانه</span>
              {isHome && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#A3FF00] shadow-[0_0_8px_#A3FF00]"
                />
              )}
            </Link>

            <div className="relative" ref={megaRef}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((prev) => !prev)}
                className={`relative inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#A3FF00] ${
                  isServices ? 'text-[#A3FF00]' : 'text-slate-300'
                }`}
              >
                <span>خدمات</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
                {isServices && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#A3FF00] shadow-[0_0_8px_#A3FF00]"
                  />
                )}
              </button>

              {megaOpen && (
                <div
                  role="menu"
                  aria-label="زیرمنوی خدمات"
                  className="absolute top-full -right-44 mt-3 w-[740px] rounded-2xl border border-white/15 bg-[#090B0E]/98 backdrop-blur-2xl p-6 shadow-2xl z-50"
                >
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        اکوسیستم خدمات دیجیتال ACCESS
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        سرویس مورد نظر خود را برای سفارش یا مشاوره انتخاب کنید
                      </p>
                    </div>
                    <Link
                      to="/pricing"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#A3FF00] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>مقایسه پکیج‌ها</span>
                      <ArrowUpLeft className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {SERVICES_CATALOG.map((service) => {
                      const Icon = SERVICE_ICONS[service.slug] || Globe;
                      return (
                        <Link
                          key={service.slug}
                          to={service.path}
                          role="menuitem"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-transparent hover:border-[#A3FF00]/35 hover:bg-white/[0.03] transition-colors"
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#161922] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#A3FF00]/40">
                            <Icon className="w-4 h-4 text-[#A3FF00]" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-100 group-hover:text-[#A3FF00] transition-colors">
                              {service.title}
                            </div>
                            <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                              {service.shortDesc}
                            </p>
                            <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
                              شروع از {formatToman(service.startingPrice)} ·{' '}
                              {service.deliveryDays}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#A3FF00] ${
                isPricing ? 'text-[#A3FF00]' : 'text-slate-300'
              }`}
            >
              <span>قیمت‌ها</span>
              {isPricing && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#A3FF00] shadow-[0_0_8px_#A3FF00]"
                />
              )}
            </Link>

            <Link
              to="/portfolio"
              className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#A3FF00] ${
                isPortfolio ? 'text-[#A3FF00]' : 'text-slate-300'
              }`}
            >
              <span>نمونه‌کارها</span>
              {isPortfolio && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#A3FF00] shadow-[0_0_8px_#A3FF00]"
                />
              )}
            </Link>

            <Link
              to="/contact"
              className={`relative whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#A3FF00] ${
                isContact ? 'text-[#A3FF00]' : 'text-slate-300'
              }`}
            >
              <span>تماس با ما</span>
              {isContact && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[#A3FF00] shadow-[0_0_8px_#A3FF00]"
                />
              )}
            </Link>
          </nav>

          {/* Zone 3: Primary Action + Cart + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/cart"
              aria-label={`سبد خرید (${itemCount} مورد)`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-[#0F1116] text-slate-200 hover:border-[#A3FF00]/50 hover:text-[#A3FF00] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#A3FF00] text-[#050505] text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {itemCount}
                </span>
              )}
            </Link>

            <Magnetic strength={0.2}>
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold lime-glow-btn whitespace-nowrap shrink-0"
              >
                ورود / ثبت‌نام
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="باز کردن منوی موبایل"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-[#0F1116] text-slate-200 hover:border-[#A3FF00]/50"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="منوی ناوبری موبایل"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-[#080A0D] border-l border-white/10 p-5 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <Logo size="sm" variant="header" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="بستن منو"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1">
                <Link
                  to="/"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-white/5"
                >
                  صفحه اصلی
                </Link>
                <Link
                  to="/pricing"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-white/5"
                >
                  مقایسه قیمت و پکیج‌ها
                </Link>
                <Link
                  to="/portfolio"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-white/5"
                >
                  نمونه‌کارها
                </Link>
                <Link
                  to="/about"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-white/5"
                >
                  درباره ACCESS
                </Link>
                <Link
                  to="/faq"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-white/5"
                >
                  سوالات متداول
                </Link>
                <Link
                  to="/contact"
                  className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-100 hover:bg-white/5"
                >
                  تماس با ما
                </Link>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="px-3 text-xs font-semibold text-slate-400 mb-2">
                  سفارش خدمات
                </p>
                <div className="space-y-1">
                  {SERVICES_CATALOG.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-[#A3FF00] hover:bg-white/5"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 space-y-2.5">
              <Link
                to="/login"
                className="block w-full text-center py-2.5 rounded-xl bg-[#A3FF00] text-[#050505] text-sm font-bold"
              >
                ورود / ثبت‌نام
              </Link>
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-2.5 rounded-xl border border-white/15 text-slate-200 text-xs font-medium hover:border-[#A3FF00]/50"
              >
                پشتیبانی تلگرام (@Limoosp)
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
