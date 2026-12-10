import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ShoppingBag, ArrowUpLeft } from 'lucide-react';
import {
  WEBSITE_TYPES,
  WEBSITE_PACKAGES,
  WEBSITE_ADDONS,
  TELEGRAM_SUPPORT_URL,
} from '../data/platformData';
import { formatToman } from '../utils/formatters';
import { isValidEmail, isValidIranPhone } from '../utils/validators';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export function WebsiteOrderPage() {
  const [selectedType, setSelectedType] = useState(WEBSITE_TYPES[0].id);
  const [selectedPkg, setSelectedPkg] = useState(WEBSITE_PACKAGES[1].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [brandName, setBrandName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const currentType =
    WEBSITE_TYPES.find((t) => t.id === selectedType) || WEBSITE_TYPES[0];
  const currentPkg =
    WEBSITE_PACKAGES.find((p) => p.id === selectedPkg) || WEBSITE_PACKAGES[1];

  const basePrice = Math.round(
    (currentPkg.price * currentType.baseMultiplier) / 100_000,
  ) * 100_000;

  const addonsObjects = WEBSITE_ADDONS.filter((a) =>
    selectedAddons.includes(a.id),
  );
  const addonsTotal = addonsObjects.reduce((s, a) => s + a.price, 0);
  const finalTotal = basePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!brandName.trim()) {
      setError('لطفاً نام برند یا عنوان سایت را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً یک آدرس ایمیل معتبر وارد نمایید.');
      return;
    }
    if (phone.trim() && !isValidIranPhone(phone)) {
      setError('شماره موبایل وارد شده معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).');
      return;
    }

    addItem({
      serviceSlug: 'website',
      serviceTitle: `طراحی سایت ${currentType.title}`,
      packageName: `پکیج ${currentPkg.name}`,
      unitPrice: basePrice,
      quantity: 1,
      addonsTotal,
      addonsLabels: addonsObjects.map((a) => a.title),
      notes: notes.trim(),
      configSummary: `برند: ${brandName.trim()} · ایمیل: ${email.trim()}`,
    });

    showToast('سفارش طراحی سایت به سبد خرید اضافه شد.', 'success');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">
          سفارش طراحی سایت اختصاصی
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          سایت خود را متناسب با نوع کسب‌وکار پیکربندی کنید
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          نوع وب‌سایت، سطح پکیج و امکانات تکمیلی را انتخاب کنید تا برآورد دقیق هزینه
          و زمان تحویل محاسبه شود.
        </p>
      </div>

      {/* Step 1: Site Type */}
      <section className="space-y-5">
        <h2 className="text-lg font-bold text-white">
          ۱. انتخاب نوع وب‌سایت
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {WEBSITE_TYPES.map((type) => {
            const active = selectedType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedType(type.id)}
                className={`text-right p-4 rounded-2xl border transition-all ${
                  active
                    ? 'bg-[#B6FF2B]/10 border-[#B6FF2B] text-white'
                    : 'bg-[#0F1116] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="text-sm font-bold">{type.title}</div>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {type.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Step 2: Packages */}
      <section className="space-y-5">
        <h2 className="text-lg font-bold text-white">۲. انتخاب پکیج طراحی</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {WEBSITE_PACKAGES.map((pkg) => {
            const active = selectedPkg === pkg.id;
            const adjustedPrice =
              Math.round((pkg.price * currentType.baseMultiplier) / 100_000) *
              100_000;
            return (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-6 transition-colors ${
                  active
                    ? 'bg-[#121610] border-[#B6FF2B]'
                    : 'bg-[#0F1116] border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">
                      پکیج {pkg.name}
                    </h3>
                    {pkg.recommended && (
                      <span className="text-xs font-semibold text-[#B6FF2B]">
                        پیشنهادی
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{pkg.audience}</p>

                  <div className="pt-2">
                    <div className="text-2xl font-extrabold text-white tabular-nums">
                      {formatToman(adjustedPrice)}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      زمان تحویل: {pkg.delivery}
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-slate-300">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#B6FF2B] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPkg(pkg.id)}
                  className={`w-full py-3 rounded-xl text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#B6FF2B] text-[#070709]'
                      : 'bg-[#161922] text-slate-200 border border-white/10 hover:border-[#B6FF2B]/50'
                  }`}
                >
                  {active ? 'انتخاب شده' : 'انتخاب این پکیج'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 3: Addons + Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white">
            ۳. امکانات تکمیلی و مشخصات پروژه
          </h2>

          <div className="space-y-3">
            <span className="block text-sm font-medium text-slate-300">
              افزونه‌های اختیاری
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {WEBSITE_ADDONS.map((addon) => {
                const checked = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`text-right p-3.5 rounded-xl border transition-colors ${
                      checked
                        ? 'bg-[#B6FF2B]/10 border-[#B6FF2B] text-white'
                        : 'bg-[#070709] border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <div className="text-xs font-semibold">{addon.title}</div>
                    <div className="text-xs text-[#B6FF2B] mt-1.5 tabular-nums">
                      + {formatToman(addon.price)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="web-brand"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  نام برند یا عنوان سایت *
                </label>
                <input
                  id="web-brand"
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="مثلاً: استودیو معماری آوا"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B6FF2B]"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="web-email"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  ایمیل جهت هماهنگی *
                </label>
                <input
                  id="web-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.ir"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B6FF2B] text-left"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="web-phone"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                شماره تماس (اختیاری)
              </label>
              <input
                id="web-phone"
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09123456789"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B6FF2B] text-left"
              />
            </div>

            <div>
              <label
                htmlFor="web-notes"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                توضیحات یا سایت‌های مرجع
              </label>
              <textarea
                id="web-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="رنگ‌بندی دلخواه، امکانات خاص یا آدرس سایت مشابه..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B6FF2B]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-400 font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>افزودن سفارش به سبد خرید</span>
            </button>
          </form>
        </div>

        {/* Summary Sticky Card */}
        <aside className="lg:col-span-5 surface-card rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
          <h3 className="text-base font-bold text-white">خلاصه پیکربندی</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">نوع سایت</dt>
              <dd className="font-semibold text-white">{currentType.title}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">پکیج انتخابی</dt>
              <dd className="font-semibold text-white">پکیج {currentPkg.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">مبلغ پایه</dt>
              <dd className="tabular-nums text-slate-200">{formatToman(basePrice)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">افزونه‌ها</dt>
              <dd className="tabular-nums text-slate-200">{formatToman(addonsTotal)}</dd>
            </div>
            <div className="pt-4 border-t border-white/10 flex justify-between gap-4 items-baseline">
              <dt className="font-bold text-white">مبلغ نهایی</dt>
              <dd className="text-xl font-extrabold text-[#B6FF2B] tabular-nums">
                {formatToman(finalTotal)}
              </dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs text-slate-400 leading-relaxed">
              نیاز به مشاوره قبل از ثبت سفارش دارید؟ مستقیماً با تیم فنی در تلگرام
              گفتگو کنید.
            </p>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              <span>مشاوره در تلگرام (@Limoosp)</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </a>
          </div>
        </aside>
      </section>
    </div>
  );
}
