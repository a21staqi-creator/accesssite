import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowLeft } from 'lucide-react';
import {
  WEBSITE_PACKAGES,
  ECOMMERCE_PACKAGES,
  TELEGRAM_BOT_TYPES,
  VPN_PLANS,
  CAFE_MENU_PACKAGES,
  COMPARISON_MATRIX,
} from '../data/platformData';
import { formatToman } from '../utils/formatters';
import { computeTabSlideDirection } from '../utils/motionHelpers';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

type PricingTab = 'website' | 'ecommerce' | 'telegram' | 'vpn' | 'cafe';

const TABS: { id: PricingTab; label: string }[] = [
  { id: 'website', label: 'طراحی سایت' },
  { id: 'ecommerce', label: 'فروشگاه آنلاین' },
  { id: 'telegram', label: 'ربات تلگرام' },
  { id: 'vpn', label: 'سرویس VPN' },
  { id: 'cafe', label: 'منوی کافه QR' },
];

export function PricingPage() {
  const [activeTab, setActiveTab] = useState<PricingTab>('website');
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleSelectTab = (nextTab: PricingTab) => {
    const prevIdx = TABS.findIndex((t) => t.id === activeTab);
    const nextIdx = TABS.findIndex((t) => t.id === nextTab);
    setSlideDir(computeTabSlideDirection(prevIdx, nextIdx));
    setActiveTab(nextTab);
  };

  const quickAdd = (
    serviceSlug: string,
    serviceTitle: string,
    packageName: string,
    unitPrice: number,
  ) => {
    addItem({
      serviceSlug,
      serviceTitle,
      packageName,
      unitPrice,
      quantity: 1,
      addonsTotal: 0,
      addonsLabels: [],
      configSummary: `انتخاب مستقیم از صفحه قیمت‌ها · ${packageName}`,
    });
    showToast(`${packageName} به سبد خرید اضافه شد.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#A3FF00]">
          تعرفه‌های شفاف و ماژولار
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          مقایسه پکیج‌ها و قیمت خدمات ACCESS
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          سرویس مورد نظر را انتخاب کنید، امکانات هر پلن را مقایسه نمایید و مستقیماً به
          سبد خرید اضافه کنید.
        </p>
      </div>

      {/* Category Switcher with Animated Underline */}
      <div
        role="tablist"
        aria-label="انتخاب دسته‌بندی تعرفه"
        className="flex flex-wrap gap-2 border-b border-white/10 pb-2"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(tab.id)}
              className={`relative px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isActive ? 'text-[#A3FF00]' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId="pricing-tab-underline"
                  transition={{ type: 'spring', stiffness: 440, damping: 35 }}
                  className="absolute -bottom-2 inset-x-0 h-[2.5px] rounded-full bg-[#A3FF00] shadow-[0_0_10px_#A3FF00]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Directional Slide + Fade Content */}
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: slideDir * -28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: slideDir * 28 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'website' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {WEBSITE_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl p-6 border flex flex-col justify-between gap-6 ${
                      pkg.recommended
                        ? 'bg-[#121610] border-[#A3FF00]'
                        : 'bg-[#0F1116] border-white/10'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white">پکیج {pkg.name}</h2>
                        {pkg.recommended && (
                          <span className="text-xs font-semibold text-[#A3FF00]">پیشنهادی</span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{pkg.audience}</p>
                      <div className="text-2xl font-extrabold text-white tabular-nums">
                        {formatToman(pkg.price)}
                      </div>
                      <p className="text-xs text-slate-400">تحویل: {pkg.delivery}</p>
                      <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#A3FF00] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() =>
                          quickAdd('website', 'طراحی سایت اختصاصی', `پکیج ${pkg.name}`, pkg.price)
                        }
                        className="w-full py-3 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold lime-glow-btn"
                      >
                        افزودن به سبد خرید
                      </button>
                      <Link
                        to="/services/website"
                        className="block w-full text-center py-2.5 rounded-xl border border-white/10 text-xs text-slate-300 hover:border-[#A3FF00]/50"
                      >
                        پیکربندی سفارشی
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'ecommerce' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {ECOMMERCE_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl p-6 border flex flex-col justify-between gap-6 ${
                      pkg.recommended
                        ? 'bg-[#121610] border-[#A3FF00]'
                        : 'bg-[#0F1116] border-white/10'
                    }`}
                  >
                    <div className="space-y-4">
                      <h2 className="text-xl font-bold text-white">{pkg.name}</h2>
                      <p className="text-xs text-slate-400">{pkg.audience}</p>
                      <div className="text-2xl font-extrabold text-white tabular-nums">
                        {formatToman(pkg.price)}
                      </div>
                      <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#A3FF00] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        quickAdd('ecommerce', 'ساخت فروشگاه آنلاین', pkg.name, pkg.price)
                      }
                      className="w-full py-3 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold lime-glow-btn"
                    >
                      افزودن به سبد خرید
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'telegram' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {TELEGRAM_BOT_TYPES.map((bot) => (
                  <div
                    key={bot.id}
                    className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <h2 className="text-lg font-bold text-white">{bot.title}</h2>
                      <div className="text-xl font-extrabold text-[#A3FF00] tabular-nums">
                        {formatToman(bot.price)}
                      </div>
                      <p className="text-xs text-slate-400">تحویل: {bot.delivery}</p>
                      <ul className="space-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
                        {bot.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#A3FF00] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        quickAdd('telegram-bot', 'ساخت ربات تلگرام', bot.title, bot.price)
                      }
                      className="w-full py-2.5 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold"
                    >
                      افزودن به سبد خرید
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'vpn' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {VPN_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                      <p className="text-xs text-slate-400">{plan.audience}</p>
                      <div className="text-2xl font-extrabold text-[#A3FF00] tabular-nums">
                        {formatToman(plan.price)}
                      </div>
                      <p className="text-xs text-slate-400">{plan.duration}</p>
                      <ul className="space-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#A3FF00] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        quickAdd('vpn', 'سرویس VPN', plan.name, plan.price)
                      }
                      className="w-full py-3 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold"
                    >
                      افزودن به سبد خرید
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'cafe' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
                {CAFE_MENU_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <h2 className="text-xl font-bold text-white">{pkg.name}</h2>
                      <p className="text-xs text-slate-400">{pkg.audience}</p>
                      <div className="text-2xl font-extrabold text-[#A3FF00] tabular-nums">
                        {formatToman(pkg.price)}
                      </div>
                      <ul className="space-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#A3FF00] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        quickAdd('cafe-menu', 'منوی دیجیتال کافه QR', pkg.name, pkg.price)
                      }
                      className="w-full py-3 rounded-xl bg-[#A3FF00] text-[#050505] text-xs font-bold"
                    >
                      افزودن به سبد خرید
                    </button>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Comparison Matrix Table */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-white">
            جدول مقایسه سطح پکیج‌های وب و فروشگاه
          </h2>
          <Link
            to="/services/custom-dev"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A3FF00] hover:underline"
          >
            <span>نیاز به پروژه کاملاً اختصاصی دارید؟</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="surface-card rounded-2xl overflow-x-auto">
          <table className="w-full text-right text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-white/10 bg-[#0B0D12]">
                <th className="py-4 px-5 font-semibold text-slate-300">ویژگی</th>
                <th className="py-4 px-5 font-semibold text-white">استارتر</th>
                <th className="py-4 px-5 font-semibold text-[#A3FF00]">حرفه‌ای</th>
                <th className="py-4 px-5 font-semibold text-white">سازمانی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {COMPARISON_MATRIX.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02]">
                  <td className="py-4 px-5 font-medium text-slate-200">
                    {row.feature}
                  </td>
                  <td className="py-4 px-5 text-slate-400">{row.starter}</td>
                  <td className="py-4 px-5 text-slate-100 font-medium">{row.pro}</td>
                  <td className="py-4 px-5 text-slate-300">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
