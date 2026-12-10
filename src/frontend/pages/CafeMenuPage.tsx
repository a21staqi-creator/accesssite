import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Coffee, QrCode, Check, ShoppingBag } from 'lucide-react';
import { CAFE_MENU_PACKAGES, SAMPLE_CAFE_ITEMS, IMAGES } from '../data/platformData';
import { formatToman } from '../utils/formatters';
import { isValidEmail } from '../utils/validators';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ResilientImage } from '../components/ResilientImage';

export function CafeMenuPage() {
  const [selectedPkgId, setSelectedPkgId] = useState(CAFE_MENU_PACKAGES[1].id);
  const [previewCategory, setPreviewCategory] = useState<string>('همه');
  const [cafeName, setCafeName] = useState('');
  const [email, setEmail] = useState('');
  const [tableCount, setTableCount] = useState('۱۰ تا ۲۰ میز');
  const [error, setError] = useState('');

  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const currentPkg =
    CAFE_MENU_PACKAGES.find((p) => p.id === selectedPkgId) ||
    CAFE_MENU_PACKAGES[1];

  const categories = ['همه', 'قهوه دمی', 'اسپرسو بار', 'نوشیدنی سرد', 'شیرینی و بیکری'];
  const visibleItems =
    previewCategory === 'همه'
      ? SAMPLE_CAFE_ITEMS
      : SAMPLE_CAFE_ITEMS.filter((item) => item.category === previewCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!cafeName.trim()) {
      setError('لطفاً نام کافه یا رستوران را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً یک ایمیل معتبر وارد نمایید.');
      return;
    }

    addItem({
      serviceSlug: 'cafe-menu',
      serviceTitle: 'وب‌اپ کافه و منوی دیجیتال QR',
      packageName: currentPkg.name,
      unitPrice: currentPkg.price,
      quantity: 1,
      addonsTotal: 0,
      addonsLabels: [],
      configSummary: `کافه: ${cafeName.trim()} · میزها: ${tableCount} · ایمیل: ${email.trim()}`,
    });
    showToast('پکیج منوی دیجیتال کافه به سبد خرید اضافه شد.', 'success');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#B6FF2B]">
            وب‌اپ تخصصی کافه و رستوران
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            منوی دیجیتال QR سریع، مدرن و بدون نیاز به چاپ مجدد
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            مشتریان با اسکن کد QR روی میز بلافاصله منوی دسته‌بندی‌شده شما را با
            تصاویر باکیفیت و قیمت‌های به‌روز مشاهده می‌کنند.
          </p>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/15">
          <ResilientImage
            src={IMAGES.cafeQr}
            alt="منوی دیجیتال QR اختصاصی روی میز کافه"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>

      {/* Interactive Live QR Menu Preview + Packages */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 surface-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <Coffee className="w-5 h-5 text-[#B6FF2B]" />
              <div>
                <h2 className="text-sm font-bold text-white">پیش‌نمایش زنده منوی QR</h2>
                <p className="text-xs text-slate-400">کافه نوآر · میز شماره ۰۴</p>
              </div>
            </div>
            <QrCode className="w-6 h-6 text-[#B6FF2B]" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPreviewCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  previewCategory === cat
                    ? 'bg-[#B6FF2B] text-[#070709]'
                    : 'bg-[#070709] text-slate-300 border border-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#070709] border border-white/10 flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-bold text-white">{item.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.note}</div>
                </div>
                <div className="text-xs font-bold text-[#B6FF2B] tabular-nums whitespace-nowrap shrink-0">
                  {formatToman(item.price)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Packages & Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {CAFE_MENU_PACKAGES.map((pkg) => {
              const active = selectedPkgId === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 ${
                    active
                      ? 'bg-[#121610] border-[#B6FF2B]'
                      : 'bg-[#0F1116] border-white/10'
                  }`}
                >
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                    <p className="text-xs text-slate-400">{pkg.audience}</p>
                    <div className="text-2xl font-extrabold text-white tabular-nums">
                      {formatToman(pkg.price)}
                    </div>
                    <ul className="space-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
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
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#B6FF2B] text-[#070709]'
                        : 'bg-[#161922] text-slate-200 border border-white/10 hover:border-[#B6FF2B]/50'
                    }`}
                  >
                    {active ? 'انتخاب شده' : 'انتخاب پکیج'}
                  </button>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="surface-card rounded-2xl p-6 space-y-4"
            noValidate
          >
            <h3 className="text-lg font-bold text-white">
              سفارش راه‌اندازی منوی دیجیتال ({currentPkg.name})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cafe-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  نام کافه یا رستوران *
                </label>
                <input
                  id="cafe-name"
                  type="text"
                  value={cafeName}
                  onChange={(e) => setCafeName(e.target.value)}
                  placeholder="مثلاً: کافه رُستری باران"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                  required
                />
              </div>
              <div>
                <label htmlFor="cafe-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                  ایمیل *
                </label>
                <input
                  id="cafe-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cafe@domain.ir"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="cafe-tables" className="block text-xs font-medium text-slate-300 mb-1.5">
                تعداد میزها برای تولید QR اختصاصی
              </label>
              <select
                id="cafe-tables"
                value={tableCount}
                onChange={(e) => setTableCount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
              >
                <option value="زیر ۱۰ میز">زیر ۱۰ میز</option>
                <option value="۱۰ تا ۲۰ میز">۱۰ تا ۲۰ میز</option>
                <option value="۲۰ تا ۵۰ میز">۲۰ تا ۵۰ میز</option>
                <option value="بیش از ۵۰ میز / چند شعبه">بیش از ۵۰ میز / چند شعبه</option>
              </select>
            </div>
            {error && (
              <p role="alert" className="text-xs text-red-400 font-medium">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn inline-flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>افزودن به سبد خرید ({formatToman(currentPkg.price)})</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
