import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, Tag, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatToman } from '../utils/formatters';
import { calculateLineSubtotal } from '../utils/pricingCalculator';

export function CartPage() {
  const {
    items,
    couponCode,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
    clearCoupon,
    totals,
  } = useCart();
  const { showToast } = useToast();

  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (!res.valid) {
      setCouponMessage(res.error || 'کد تخفیف نامعتبر است.');
      return;
    }
    setCouponMessage(null);
    showToast('کد تخفیف با موفقیت اعمال شد.', 'success');
  };

  const handleCheckout = () => {
    setCheckoutSubmitted(true);
    showToast('پیش‌فاکتور سفارش آماده شد.', 'success');
  };

  if (checkoutSubmitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="surface-card rounded-2xl p-8 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#B6FF2B]/15 border border-[#B6FF2B]/40 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7 text-[#B6FF2B]" />
          </div>
          <h1 className="text-2xl font-bold text-white">پیش‌فاکتور شما آماده است</h1>
          <p className="text-sm text-slate-300 leading-relaxed max-w-lg mx-auto">
            مبلغ نهایی سبد خرید شما{' '}
            <span className="text-[#B6FF2B] font-bold tabular-nums">
              {formatToman(totals.total)}
            </span>{' '}
            ثبت شد. برای نهایی‌سازی پرداخت کارت‌به‌کارت، آپلود رسید یا پرداخت با
            کیف پول، وارد حساب کاربری خود شوید.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
            >
              ورود و پرداخت سفارش
            </Link>
            <button
              type="button"
              onClick={() => setCheckoutSubmitted(false)}
              className="px-5 py-3 rounded-xl border border-white/15 text-sm font-semibold text-slate-300 hover:text-white"
            >
              بازگشت به سبد خرید
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#B6FF2B]">مدیریت سفارش‌ها</p>
          <h1 className="text-3xl font-extrabold text-white mt-1">سبد خرید</h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearCart();
              showToast('سبد خرید خالی شد.', 'info');
            }}
            className="text-xs font-medium text-slate-400 hover:text-red-400 transition-colors"
          >
            پاک کردن سبد خرید
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="surface-card rounded-2xl p-12 text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#161922] border border-white/10 flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-white">سبد خرید شما خالی است</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            برای شروع پروژه، یکی از خدمات طراحی سایت، فروشگاه آنلاین، ربات تلگرام یا
            منوی دیجیتال را انتخاب کنید.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/services/website"
              className="px-6 py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
            >
              سفارش طراحی سایت
            </Link>
            <Link
              to="/pricing"
              className="px-6 py-3 rounded-xl border border-white/15 text-sm font-semibold text-slate-200 hover:border-[#B6FF2B]"
            >
              مشاهده تعرفه‌ها
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const lineTotal = calculateLineSubtotal(item);
              return (
                <div
                  key={item.id}
                  className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="text-xs text-[#B6FF2B] font-semibold">
                      {item.serviceTitle}
                    </div>
                    <h2 className="text-base font-bold text-white">
                      {item.packageName}
                    </h2>
                    <p className="text-xs text-slate-400">{item.configSummary}</p>
                    {item.addonsLabels.length > 0 && (
                      <p className="text-xs text-slate-300">
                        افزونه‌ها: {item.addonsLabels.join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    <div className="flex items-center gap-2 bg-[#070709] border border-white/10 rounded-xl p-1">
                      <button
                        type="button"
                        aria-label={`افزایش تعداد ${item.packageName}`}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/10"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`کاهش تعداد ${item.packageName}`}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:bg-white/10"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-left min-w-[120px]">
                      <div className="text-sm font-extrabold text-white tabular-nums">
                        {formatToman(lineTotal)}
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`حذف ${item.packageName} از سبد خرید`}
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary & Coupon */}
          <aside className="lg:col-span-4 surface-card rounded-2xl p-6 space-y-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-white">خلاصه فاکتور</h2>

            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label htmlFor="coupon-code" className="block text-xs text-slate-300">
                کد تخفیف (نمونه: ACCESS10)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="coupon-code"
                    type="text"
                    dir="ltr"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="ACCESS10"
                    className="w-full pr-9 pl-3 py-2 rounded-xl bg-[#070709] border border-white/15 text-xs text-white text-left uppercase focus:outline-none focus:border-[#B6FF2B]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#161922] border border-white/15 text-xs font-semibold text-white hover:border-[#B6FF2B]"
                >
                  اعمال
                </button>
              </div>
              {couponMessage && (
                <p role="alert" className="text-xs text-red-400">
                  {couponMessage}
                </p>
              )}
              {totals.appliedRule && (
                <div className="flex items-center justify-between text-xs text-[#B6FF2B] pt-1">
                  <span>{totals.appliedRule.description}</span>
                  <button
                    type="button"
                    onClick={() => {
                      clearCoupon();
                      setCouponInput('');
                    }}
                    className="underline text-slate-400 hover:text-white"
                  >
                    حذف
                  </button>
                </div>
              )}
            </form>

            <dl className="space-y-3 pt-4 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-400">جمع کل خدمات</dt>
                <dd className="tabular-nums text-slate-200">
                  {formatToman(totals.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">تخفیف</dt>
                <dd className="tabular-nums text-[#B6FF2B]">
                  {totals.discount > 0 ? `- ${formatToman(totals.discount)}` : '۰ تومان'}
                </dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/10 items-baseline">
                <dt className="font-bold text-white">مبلغ قابل پرداخت</dt>
                <dd className="text-xl font-extrabold text-[#B6FF2B] tabular-nums">
                  {formatToman(totals.total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn inline-flex items-center justify-center gap-2"
            >
              <span>ادامه و ثبت نهایی سفارش</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
