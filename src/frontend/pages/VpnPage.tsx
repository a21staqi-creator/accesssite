import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Check, ShoppingBag, Smartphone, Laptop, ArrowUpLeft } from 'lucide-react';
import { VPN_PLANS, VPN_GUIDES, TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { formatToman } from '../utils/formatters';
import { isValidEmail } from '../utils/validators';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export function VpnPage() {
  const [selectedPlanId, setSelectedPlanId] = useState(VPN_PLANS[1].id);
  const [activeOs, setActiveOs] = useState(VPN_GUIDES[0].os);
  const [email, setEmail] = useState('');
  const [locationPref, setLocationPref] = useState('آلمان (پینگ بهینه)');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const currentPlan =
    VPN_PLANS.find((p) => p.id === selectedPlanId) || VPN_PLANS[1];
  const currentGuide =
    VPN_GUIDES.find((g) => g.os === activeOs) || VPN_GUIDES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('لطفاً ایمیل معتبر خود را برای دریافت اشتراک وارد کنید.');
      return;
    }

    addItem({
      serviceSlug: 'vpn',
      serviceTitle: 'سرویس VPN و شبکه',
      packageName: currentPlan.name,
      unitPrice: currentPlan.price,
      quantity,
      addonsTotal: 0,
      addonsLabels: [],
      configSummary: `لوکیشن: ${locationPref} · ایمیل: ${email.trim()}`,
    });
    showToast('پلن VPN به سبد خرید اضافه شد.', 'success');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">
          Global Access · زیرساخت شبکه اختصاصی
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          سرویس‌های VPN پایدار با آی‌پی اختصاصی و پینگ بهینه
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          مناسب توسعه‌دهندگان، تریدرها و تیم‌های کاری نیازمند اتصال مداوم بدون افت
          سرعت روی موبایل و دسکتاپ.
        </p>
      </div>

      {/* Plans */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {VPN_PLANS.map((plan) => {
          const active = selectedPlanId === plan.id;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-6 border flex flex-col justify-between gap-6 ${
                active
                  ? 'bg-[#121610] border-[#B6FF2B]'
                  : 'bg-[#0F1116] border-white/10'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Shield className="w-5 h-5 text-[#B6FF2B]" />
                  {plan.recommended && (
                    <span className="text-xs font-semibold text-[#B6FF2B]">
                      پیشنهاد ویژه
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                  <p className="text-xs text-slate-400 mt-1">{plan.audience}</p>
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white tabular-nums">
                    {formatToman(plan.price)}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{plan.duration}</div>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#B6FF2B] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`w-full py-3 rounded-xl text-sm font-bold transition-colors ${
                  active
                    ? 'bg-[#B6FF2B] text-[#070709]'
                    : 'bg-[#161922] text-slate-200 border border-white/10 hover:border-[#B6FF2B]/50'
                }`}
              >
                {active ? 'پلن انتخاب‌شده' : 'انتخاب این پلن'}
              </button>
            </div>
          );
        })}
      </section>

      {/* Connection Guides + Order Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 surface-card rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-white">راهنمای اتصال سریع</h2>
          <div className="flex flex-wrap gap-2 p-1 bg-[#070709] rounded-xl border border-white/10">
            {VPN_GUIDES.map((g) => (
              <button
                key={g.os}
                type="button"
                onClick={() => setActiveOs(g.os)}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 ${
                  activeOs === g.os
                    ? 'bg-[#B6FF2B] text-[#070709]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {g.os === 'Windows / macOS' ? (
                  <Laptop className="w-3.5 h-3.5" />
                ) : (
                  <Smartphone className="w-3.5 h-3.5" />
                )}
                <span dir="ltr">{g.os}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">{currentGuide.title}</h3>
            <ol className="space-y-3">
              {currentGuide.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="font-mono-num w-6 h-6 rounded-lg bg-[#161922] border border-white/10 text-[#B6FF2B] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-4 border-t border-white/10">
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              <span>دریافت راهنمای تنظیم از پشتیبانی (@Limoosp)</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Order Form */}
        <div className="lg:col-span-6 surface-card rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-white">
            سفارش {currentPlan.name}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="vpn-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                ایمیل جهت ارسال مشخصات اشتراک *
              </label>
              <input
                id="vpn-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="vpn-loc" className="block text-xs font-medium text-slate-300 mb-1.5">
                  لوکیشن ترجیحی
                </label>
                <select
                  id="vpn-loc"
                  value={locationPref}
                  onChange={(e) => setLocationPref(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                >
                  <option value="آلمان (پینگ بهینه)">آلمان (پینگ بهینه)</option>
                  <option value="هلند (ترافیک پایدار)">هلند (ترافیک پایدار)</option>
                  <option value="فنلاند (آی‌پی ثابت)">فنلاند (آی‌پی ثابت)</option>
                  <option value="ترکیه / امارات (نزدیک‌ترین)">ترکیه / امارات</option>
                </select>
              </div>
              <div>
                <label htmlFor="vpn-qty" className="block text-xs font-medium text-slate-300 mb-1.5">
                  تعداد اشتراک (ماه)
                </label>
                <input
                  id="vpn-qty"
                  type="number"
                  min={1}
                  max={12}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white tabular-nums focus:outline-none focus:border-[#B6FF2B]"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-400 font-medium">
                {error}
              </p>
            )}

            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-slate-300">
                جمع قابل پرداخت:{' '}
                <span className="text-lg font-extrabold text-[#B6FF2B] tabular-nums">
                  {formatToman(currentPlan.price * quantity)}
                </span>
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn inline-flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد خرید</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
