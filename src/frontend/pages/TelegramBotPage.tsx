import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Check, ShoppingBag, ArrowUpLeft } from 'lucide-react';
import { TELEGRAM_BOT_TYPES, IMAGES, TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { formatToman } from '../utils/formatters';
import { isValidEmail } from '../utils/validators';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { ResilientImage } from '../components/ResilientImage';

export function TelegramBotPage() {
  const [selectedBotId, setSelectedBotId] = useState(TELEGRAM_BOT_TYPES[1].id);
  const [projectTitle, setProjectTitle] = useState('');
  const [email, setEmail] = useState('');
  const [serverPref, setServerPref] = useState('نیاز به راه‌اندازی روی سرور خودم');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const { addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const currentBot =
    TELEGRAM_BOT_TYPES.find((b) => b.id === selectedBotId) ||
    TELEGRAM_BOT_TYPES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!projectTitle.trim()) {
      setError('لطفاً عنوان یا موضوع ربات را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً ایمیل معتبر وارد نمایید.');
      return;
    }

    addItem({
      serviceSlug: 'telegram-bot',
      serviceTitle: 'ساخت ربات تلگرام',
      packageName: currentBot.title,
      unitPrice: currentBot.price,
      quantity: 1,
      addonsTotal: 0,
      addonsLabels: [],
      notes: notes.trim(),
      configSummary: `عنوان: ${projectTitle.trim()} · استقرار: ${serverPref} · ایمیل: ${email.trim()}`,
    });
    showToast('سفارش ساخت ربات تلگرام به سبد خرید اضافه شد.', 'success');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold text-[#B6FF2B]">
            اتوماسیون و توسعه ربات تلگرام
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            ربات‌های سریع و پایدار تلگرام با سورس‌کد تمیز و پنل مدیریت
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            از ربات فروشگاهی و فروش کانفیگ تا آپلودر، پشتیبانی و مدیریت هوشمند گروه و
            کانال؛ کاملاً مهندسی‌شده با دیتابیس اختصاصی و بدون محدودیت پلتفرمی.
          </p>
          <a
            href={TELEGRAM_SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B6FF2B] hover:underline"
          >
            <span>مشاوره سناریوی ربات در تلگرام (@Limoosp)</span>
            <ArrowUpLeft className="w-4 h-4" />
          </a>
        </div>
        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/15">
          <ResilientImage
            src={IMAGES.botInfra}
            alt="معماری سرور و اتوماسیون ربات‌های تلگرام ACCESS"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>

      {/* Bot Types Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">انواع ربات و تعرفه پایه</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TELEGRAM_BOT_TYPES.map((bot) => {
            const active = selectedBotId === bot.id;
            return (
              <div
                key={bot.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-5 transition-colors ${
                  active
                    ? 'bg-[#121610] border-[#B6FF2B]'
                    : 'bg-[#0F1116] border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#161922] border border-white/10 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-[#B6FF2B]" />
                    </div>
                    {bot.recommended && (
                      <span className="text-xs font-semibold text-[#B6FF2B]">
                        پرتقاضا
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{bot.title}</h3>
                    <div className="text-xl font-extrabold text-white mt-2 tabular-nums">
                      {formatToman(bot.price)}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">تحویل: {bot.delivery}</p>
                  </div>
                  <ul className="space-y-2 pt-3 border-t border-white/10 text-xs text-slate-300">
                    {bot.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#B6FF2B] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedBotId(bot.id)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#B6FF2B] text-[#070709]'
                      : 'bg-[#161922] text-slate-200 border border-white/10 hover:border-[#B6FF2B]/50'
                  }`}
                >
                  {active ? 'انتخاب شده' : 'انتخاب این ربات'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Order Form */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 max-w-3xl">
        <h2 className="text-xl font-bold text-white mb-6">
          ثبت سفارش {currentBot.title}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bot-title" className="block text-xs font-medium text-slate-300 mb-1.5">
                عنوان پروژه یا نام ربات *
              </label>
              <input
                id="bot-title"
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="مثلاً: ربات فروش اکانت پریمیوم"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>
            <div>
              <label htmlFor="bot-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                ایمیل *
              </label>
              <input
                id="bot-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="bot-server" className="block text-xs font-medium text-slate-300 mb-1.5">
              نحوه استقرار و تحویل
            </label>
            <select
              id="bot-server"
              value={serverPref}
              onChange={(e) => setServerPref(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
            >
              <option value="نیاز به راه‌اندازی روی سرور خودم">
                راه‌اندازی روی سرور خارج خودم (تحویل سورس + نصب)
              </option>
              <option value="تحویل سورس‌کد و راهنمای نصب">
                تحویل سورس‌کد کامل به همراه راهنمای نصب
              </option>
              <option value="نیاز به مشاوره برای تهیه سرور">
                نیاز به مشاوره برای تهیه سرور مناسب ربات
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="bot-notes" className="block text-xs font-medium text-slate-300 mb-1.5">
              سناریو و امکانات مدنظر
            </label>
            <textarea
              id="bot-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="منوها، دکمه‌ها، سطوح دسترسی و اتصال به پنل وب..."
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
              مبلغ برآوردی:{' '}
              <span className="font-bold text-[#B6FF2B] tabular-nums">
                {formatToman(currentBot.price)}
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
