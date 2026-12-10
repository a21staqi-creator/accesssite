import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Logo } from '../components/Logo';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full surface-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <div className="flex justify-center">
          <Logo size="sm" variant="full" animated />
        </div>
        <div className="font-mono-num text-6xl sm:text-7xl font-extrabold text-[#B6FF2B] tracking-tight">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white">صفحه مورد نظر پیدا نشد</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            آدرسی که وارد کرده‌اید جابه‌جا شده یا وجود ندارد. می‌توانید به صفحه
            اصلی برگردید یا خدمات ما را بررسی کنید.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>
          <Link
            to="/services/website"
            className="px-6 py-3 rounded-xl border border-white/15 text-sm font-semibold text-slate-200 hover:border-[#B6FF2B]"
          >
            مشاهده خدمات
          </Link>
        </div>
      </div>
    </div>
  );
}
