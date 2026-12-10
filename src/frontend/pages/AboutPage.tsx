import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_PILLARS, IMAGES, TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { ResilientImage } from '../components/ResilientImage';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="font-display-en text-xs font-semibold tracking-[0.26em] text-[#B6FF2B]">
            CONNECT · BUILD · BEYOND
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            درباره ACCESS؛ استودیو و پلتفرم یکپارچه مهندسی وب و زیرساخت
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            ACCESS با هدف پر کردن شکاف میان طراحی مدرن جهانی و مهندسی نرم‌افزار
            پایدار شکل گرفت. ما باور داریم هر کسب‌وکاری شایسته وب‌سایت، فروشگاه و
            ابزارهای اتوماسیونی است که بدون وابستگی‌های شکننده و با بالاترین کیفیت
            کدنویسی اجرا شوند.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/services/website"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
            >
              <span>شروع همکاری</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 text-slate-200 text-sm font-semibold hover:border-[#B6FF2B]"
            >
              <span>تلگرام رسمی (@Limoosp)</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/15">
          <ResilientImage
            src={IMAGES.aboutStudio}
            alt="تیم مهندسی نرم‌افزار و طراحی رابط کاربری ACCESS"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>

      {/* 4 Brand Pillars Deep Dive */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">چهار ستون هویت ACCESS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRAND_PILLARS.map((pillar, i) => (
            <div key={pillar.id} className="surface-card rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display-en text-lg font-bold text-[#B6FF2B]">
                  {pillar.enTitle}
                </span>
                <span className="font-mono-num text-xs text-slate-500">0{i + 1}</span>
              </div>
              <h3 className="text-base font-bold text-white">{pillar.faTitle}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
