import React, { useState } from 'react';
import { Send, Clock, MessageSquare, CheckCircle2, ArrowUpLeft } from 'lucide-react';
import { TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { isValidEmail } from '../utils/validators';
import { useToast } from '../context/ToastContext';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('لطفاً نام خود را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً یک آدرس ایمیل معتبر وارد کنید.');
      return;
    }
    if (message.trim().length < 10) {
      setError('متن پیام باید حداقل ۱۰ کاراکتر باشد.');
      return;
    }

    setSent(true);
    showToast('پیام شما با موفقیت ارسال شد.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">ارتباط مستقیم با تیم ACCESS</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">تماس با ما</h1>
        <p className="text-base text-slate-300 leading-relaxed">
          برای مشاوره پیش از خرید، پیگیری سفارش یا طرح‌های سازمانی پیام خود را ثبت
          کنید یا مستقیماً از طریق تلگرام با ما در ارتباط باشید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#B6FF2B]/15 border border-[#B6FF2B]/40 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-[#B6FF2B]" />
              </div>
              <h2 className="text-xl font-bold text-white">پیام شما دریافت شد</h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                تیم پشتیبانی پیام شما را بررسی کرده و پاسخ را به ایمیل{' '}
                <span dir="ltr">{email}</span> ارسال خواهد کرد.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage('');
                  setSubject('');
                }}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#B6FF2B]"
              >
                ارسال پیام جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="نام شما"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    ایمیل *
                  </label>
                  <input
                    id="c-email"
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
                <label htmlFor="c-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                  موضوع
                </label>
                <input
                  id="c-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="مشاوره طراحی سایت / ربات تلگرام / پیگیری سفارش"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                />
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-medium text-slate-300 mb-1.5">
                  متن پیام *
                </label>
                <textarea
                  id="c-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="پیام یا سوال خود را بنویسید..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                  required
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
                <Send className="w-4 h-4" />
                <span>ارسال پیام</span>
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-5 h-5 text-[#B6FF2B]" />
              <h2 className="text-base font-bold text-white">پشتیبانی سریع تلگرام</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              سریع‌ترین راه گفتگو با کارشناسان ACCESS برای مشاوره خرید یا پیگیری
              پروژه، پیام در تلگرام رسمی ماست.
            </p>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#B6FF2B]/15 border border-[#B6FF2B]/40 text-[#B6FF2B] text-sm font-bold hover:bg-[#B6FF2B] hover:text-[#070709] transition-colors"
            >
              <span>باز کردن تلگرام (@Limoosp)</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[#B6FF2B]" />
              <h2 className="text-base font-bold text-white">ساعات پاسخ‌گویی</h2>
            </div>
            <p className="text-sm text-slate-300">
              شنبه تا پنج‌شنبه: ۹:۰۰ تا ۲۱:۰۰
            </p>
            <p className="text-xs text-slate-400">
              تیکت‌های فنی و موارد اضطراری سرور در روزهای تعطیل نیز پایش می‌شوند.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
