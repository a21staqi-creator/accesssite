import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, FileText } from 'lucide-react';
import { computeTabSlideDirection } from '../utils/motionHelpers';

export function LegalPage() {
  const [tab, setTab] = useState<'terms' | 'privacy'>('terms');
  const [dir, setDir] = useState<1 | -1>(1);

  const selectTab = (next: 'terms' | 'privacy') => {
    const order = { terms: 0, privacy: 1 };
    setDir(computeTabSlideDirection(order[tab], order[next]));
    setTab(next);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold text-[#A3FF00]">چارچوب حقوقی ACCESS</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          قوانین استفاده و حریم خصوصی
        </h1>
        <p className="text-sm text-slate-400">آخرین به‌روزرسانی: ۱۴۰۴/۰۱/۱۰</p>
      </div>

      <div className="flex gap-4 border-b border-white/10 pb-2 w-fit">
        <button
          type="button"
          onClick={() => selectTab('terms')}
          className={`relative inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors ${
            tab === 'terms' ? 'text-[#A3FF00]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>قوانین و شرایط خدمات</span>
          {tab === 'terms' && (
            <motion.span
              layoutId="legal-tab-underline"
              transition={{ type: 'spring', stiffness: 440, damping: 35 }}
              className="absolute -bottom-2 inset-x-0 h-[2.5px] rounded-full bg-[#A3FF00]"
            />
          )}
        </button>
        <button
          type="button"
          onClick={() => selectTab('privacy')}
          className={`relative inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold transition-colors ${
            tab === 'privacy' ? 'text-[#A3FF00]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>حریم خصوصی کاربران</span>
          {tab === 'privacy' && (
            <motion.span
              layoutId="legal-tab-underline"
              transition={{ type: 'spring', stiffness: 440, damping: 35 }}
              className="absolute -bottom-2 inset-x-0 h-[2.5px] rounded-full bg-[#A3FF00]"
            />
          )}
        </button>
      </div>

      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: dir * -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * 24 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {tab === 'terms' ? (
        <article className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۱. ثبت سفارش و شروع پروژه</h2>
            <p>
              تمامی سفارش‌ها پس از ثبت در پلتفرم و تایید پرداخت از طریق کیف پول یا
              بررسی رسید کارت‌به‌کارت توسط ادمین وارد مرحله اجرا می‌شوند. زمان
              تحویل اعلام‌شده برای هر پکیج از لحظه تایید نهایی پرداخت محاسبه می‌شود.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۲. مالکیت سورس‌کد و تحویل</h2>
            <p>
              در پروژه‌های طراحی سایت، فروشگاه آنلاین، ربات تلگرام و کدنویسی
              اختصاصی، پس از تسویه کامل، سورس‌کد و دسترسی‌های پروژه در اختیار
              کارفرما قرار می‌گیرد.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۳. استفاده مجاز از سرویس‌ها</h2>
            <p>
              کاربران متعهد می‌شوند از سرویس‌های طراحی‌شده، ربات‌ها و خدمات شبکه
              صرفاً در چارچوب قوانین جاری و بدون ایجاد اختلال یا سوءاستفاده امنیتی
              بهره‌برداری کنند.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۴. پشتیبانی و نگهداری</h2>
            <p>
              هر پکیج دارای دوره پشتیبانی رایگان مشخص‌شده در فاکتور است. رفع خطاهای
              احتمالی کد در این بازه بدون هزینه انجام می‌شود و افزودن ماژول‌های جدید
              خارج از اسکوپ اولیه با برآورد مجزا صورت می‌گیرد.
            </p>
          </section>
        </article>
      ) : (
        <article className="surface-card rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۱. اطلاعات جمع‌آوری‌شده</h2>
            <p>
              اطلاعاتی نظیر نام، ایمیل تاییدشده، شماره تماس اختیاری، سوابق سفارش و
              رسیدهای پرداخت صرفاً برای ارائه خدمات، احراز هویت امن و پیگیری
              تیکت‌های پشتیبانی ذخیره می‌شوند.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۲. امنیت رمز عبور و نشست‌ها</h2>
            <p>
              تمامی رمزهای عبور با الگوریتم استاندارد رمزنگاری (bcrypt) هش شده و
              هرگز به‌صورت متن ساده نگهداری نمی‌شوند. ارتباط نشست کاربری با کوکی
              امن و محافظت‌شده انجام می‌گیرد.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">۳. عدم اشتراک‌گذاری با ثالث</h2>
            <p>
              اطلاعات شخصی، سورس پروژه‌ها و داده‌های تجاری مشتریان تحت هیچ شرایطی در
              اختیار اشخاص یا شرکت‌های ثالث قرار نمی‌گیرد.
            </p>
          </section>
        </article>
      )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
