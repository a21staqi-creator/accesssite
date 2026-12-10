import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ShoppingBag, CreditCard, PackageCheck, Search, BarChart3 } from 'lucide-react';
import { ECOMMERCE_PACKAGES, IMAGES } from '../data/platformData';
import { formatToman } from '../utils/formatters';
import { isValidEmail } from '../utils/validators';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ResilientImage } from '../components/ResilientImage';

const STORE_CAPABILITIES = [
  {
    icon: CreditCard,
    title: 'پرداخت منعطف و کارت‌به‌کارت',
    desc: 'پشتیبانی از تایید رسید کارت‌به‌کارت، کیف پول مشتری و آماده اتصال به درگاه‌های بانکی.',
  },
  {
    icon: PackageCheck,
    title: 'مدیریت انبار و تنوع محصول',
    desc: 'ثبت رنگ، سایز، موجودی لحظه‌ای و تغییر وضعیت ارسال از ثبت تا تحویل.',
  },
  {
    icon: Search,
    title: 'فیلتر سریع و سئوی فروشگاهی',
    desc: 'ساختار URL استاندارد، اسکیما محصول و جستجوی آنی برای افزایش فروش ارگانیک.',
  },
  {
    icon: BarChart3,
    title: 'گزارش فروش و کد تخفیف',
    desc: 'تعریف کد تخفیف درصدی و مبلغی، محاسبه حاشیه سود و گزارش‌گیری دوره‌ای.',
  },
];

export function EcommercePage() {
  const [selectedPkg, setSelectedPkg] = useState(ECOMMERCE_PACKAGES[1].id);
  const [storeName, setStoreName] = useState('');
  const [email, setEmail] = useState('');
  const [productCount, setProductCount] = useState('تا ۲۰۰ محصول');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const currentPkg =
    ECOMMERCE_PACKAGES.find((p) => p.id === selectedPkg) || ECOMMERCE_PACKAGES[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!storeName.trim()) {
      setError('لطفاً نام فروشگاه را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً یک ایمیل معتبر وارد کنید.');
      return;
    }

    addItem({
      serviceSlug: 'ecommerce',
      serviceTitle: 'ساخت فروشگاه آنلاین',
      packageName: currentPkg.name,
      unitPrice: currentPkg.price,
      quantity: 1,
      addonsTotal: 0,
      addonsLabels: [],
      notes: notes.trim(),
      configSummary: `فروشگاه: ${storeName.trim()} · ظرفیت: ${productCount} · ایمیل: ${email.trim()}`,
    });
    showToast('پکیج فروشگاه آنلاین به سبد خرید اضافه شد.', 'success');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#B6FF2B]">
            پلتفرم فروشگاه‌ساز ACCESS
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            فروشگاه آنلاین اختصاصی با سرعت بالا و تجربه خرید بی‌نقص
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            فروشگاهی بسازید که روی موبایل و دسکتاپ بدون کندی کار کند، مدیریت موجودی و
            کد تخفیف را ساده کند و آماده رشد ترافیک شما باشد.
          </p>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/15">
          <ResilientImage
            src={IMAGES.ecommerce}
            alt="پیش‌نمایش فروشگاه آنلاین اختصاصی ACCESS"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>

      {/* Capabilities */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {STORE_CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <div key={cap.title} className="surface-card rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#161922] border border-white/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#B6FF2B]" />
              </div>
              <h2 className="text-base font-bold text-white">{cap.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{cap.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Packages */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">پکیج‌های ساخت فروشگاه</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ECOMMERCE_PACKAGES.map((pkg) => {
            const active = selectedPkg === pkg.id;
            return (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-6 ${
                  active
                    ? 'bg-[#121610] border-[#B6FF2B]'
                    : 'bg-[#0F1116] border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                    {pkg.recommended && (
                      <span className="text-xs font-semibold text-[#B6FF2B]">
                        محبوب‌ترین
                      </span>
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
                        <Check className="w-4 h-4 text-[#B6FF2B] shrink-0 mt-0.5" />
                        <span>{f}</span>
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

      {/* Order Form */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 max-w-3xl">
        <h2 className="text-xl font-bold text-white mb-6">
          ثبت سفارش راه‌اندازی فروشگاه ({currentPkg.name})
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ecom-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                نام فروشگاه *
              </label>
              <input
                id="ecom-name"
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="مثلاً: گالری ساعت ونوس"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>
            <div>
              <label htmlFor="ecom-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                ایمیل *
              </label>
              <input
                id="ecom-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="store@domain.ir"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="ecom-count" className="block text-xs font-medium text-slate-300 mb-1.5">
              تعداد تقریبی محصولات
            </label>
            <select
              id="ecom-count"
              value={productCount}
              onChange={(e) => setProductCount(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
            >
              <option value="تا ۵۰ محصول">تا ۵۰ محصول</option>
              <option value="تا ۲۰۰ محصول">تا ۲۰۰ محصول</option>
              <option value="۲۰۰ تا ۱۰۰۰ محصول">۲۰۰ تا ۱۰۰۰ محصول</option>
              <option value="بیش از ۱۰۰۰ محصول">بیش از ۱۰۰۰ محصول</option>
            </select>
          </div>

          <div>
            <label htmlFor="ecom-notes" className="block text-xs font-medium text-slate-300 mb-1.5">
              توضیحات دسته‌بندی و امکانات مورد نیاز
            </label>
            <textarea
              id="ecom-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="حوزه فروش، روش ارسال، نیاز به اتصال انبار یا فاکتور..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-400 font-medium">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="text-sm text-slate-300">
              مبلغ پکیج:{' '}
              <span className="font-bold text-[#B6FF2B] tabular-nums">
                {formatToman(currentPkg.price)}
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
      </section>
    </div>
  );
}
