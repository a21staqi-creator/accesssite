import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft } from 'lucide-react';
import { Logo } from './Logo';
import { Magnetic } from './MagneticButton';
import {
  SERVICES_CATALOG,
  BRAND_PILLARS,
  TELEGRAM_SUPPORT_URL,
} from '../data/platformData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060709] pb-24 lg:pb-10 pt-14 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo size="md" variant="full" />
            <p className="text-sm text-slate-400 leading-relaxed pt-1">
              پلتفرم تخصصی طراحی سایت، فروشگاه آنلاین، ربات تلگرام، خدمات شبکه و
              مهندسی نرم‌افزار با استاندارد جهانی.
            </p>
            <div className="pt-1">
              <Magnetic strength={0.22}>
                <a
                  href={TELEGRAM_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#B6FF2B]/35 bg-[#B6FF2B]/10 text-[#B6FF2B] text-xs font-semibold hover:bg-[#B6FF2B] hover:text-[#070709] transition-colors"
                >
                  <span>ارتباط مستقیم در تلگرام</span>
                  <ArrowUpLeft className="w-3.5 h-3.5" />
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">خدمات ACCESS</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SERVICES_CATALOG.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="hover:text-[#B6FF2B] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Information */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">دسترسی و اطلاعات</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/pricing" className="hover:text-[#B6FF2B] transition-colors">
                  مقایسه پکیج‌ها و قیمت‌ها
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-[#B6FF2B] transition-colors">
                  نمونه‌کارهای منتخب
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B6FF2B] transition-colors">
                  درباره برند ACCESS
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#B6FF2B] transition-colors">
                  سوالات متداول
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B6FF2B] transition-colors">
                  تماس با ما
                </Link>
              </li>
              <li>
                <Link to="/legal" className="hover:text-[#B6FF2B] transition-colors">
                  قوانین و حریم خصوصی
                </Link>
              </li>
            </ul>
          </div>

          {/* Four Brand Pillars */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">چهار ستون اصلی</h3>
            <ul className="space-y-3 text-xs text-slate-400">
              {BRAND_PILLARS.map((pillar) => (
                <li key={pillar.id} className="space-y-0.5">
                  <div className="font-display-en text-slate-200 font-semibold">
                    {pillar.enTitle}
                  </div>
                  <div className="text-slate-400">{pillar.faTitle}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© ۱۴۰۴ پلتفرم ACCESS. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-4">
            <Link to="/legal" className="hover:text-slate-300 transition-colors">
              قوانین استفاده
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/cart" className="hover:text-slate-300 transition-colors">
              سبد خرید
            </Link>
            <span aria-hidden="true">·</span>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B6FF2B] transition-colors"
            >
              پشتیبانی @Limoosp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
