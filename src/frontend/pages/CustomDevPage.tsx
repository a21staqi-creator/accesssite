import React, { useState } from 'react';
import { Code2, Database, Cpu, ShieldCheck, CheckCircle2, ArrowUpLeft } from 'lucide-react';
import { TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { isValidEmail } from '../utils/validators';
import { useToast } from '../context/ToastContext';

const TECH_STACK = [
  { icon: Code2, title: 'بک‌اند و API استاندارد', detail: 'Node.js, Express, TypeScript, REST & WebSocket' },
  { icon: Database, title: 'طراحی و بهینه‌سازی دیتابیس', detail: 'SQLite, PostgreSQL, مهاجرت و مدل‌سازی داده' },
  { icon: Cpu, title: 'داشبورد و وب‌اپلیکیشن مدرن', detail: 'React, Tailwind CSS, پنل‌های مدیریتی و گزارش‌ساز' },
  { icon: ShieldCheck, title: 'امنیت و استقرار سرور لینوکس', detail: 'اوبونتو ۲۴.۰۴، Nginx، PM2، SSL و سخت‌افزار ایمن' },
];

export function CustomDevPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('سامانه تحت وب و داشبورد اختصاصی');
  const [budget, setBudget] = useState('۲۰ تا ۴۰ میلیون تومان');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('لطفاً نام یا عنوان مجموعه را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً ایمیل معتبر وارد کنید.');
      return;
    }
    if (brief.trim().length < 20) {
      setError('لطفاً شرح پروژه را حداقل در ۲۰ کاراکتر توضیح دهید.');
      return;
    }

    const refCode = `DEV-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedRef(refCode);
    showToast('شرح پروژه اختصاصی شما با موفقیت ثبت شد.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">
          Developer First · مهندسی نرم‌افزار سفارشی
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          کدنویسی و پیاده‌سازی پروژه‌های نرم‌افزاری اختصاصی
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          اگر نیاز به یک سامانه کاملاً اختصاصی، وب‌سرویس، اتوماسیون سازمانی یا داشبورد
          تحلیلی دارید، تیم فنی ACCESS از تحلیل معماری تا استقرار روی سرور کنار شماست.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TECH_STACK.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="surface-card rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#161922] border border-white/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#B6FF2B]" />
              </div>
              <h2 className="text-base font-bold text-white">{item.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed" dir="ltr">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8">
          {submittedRef ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#B6FF2B]/15 border border-[#B6FF2B]/40 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-[#B6FF2B]" />
              </div>
              <h2 className="text-xl font-bold text-white">
                پروپوزال اولیه پروژه ثبت شد
              </h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                کد پیگیری شما:{' '}
                <span className="font-mono-num text-[#B6FF2B] font-bold">
                  {submittedRef}
                </span>
                . تیم فنی پس از بررسی نیازمندی‌ها، برآورد دقیق زمان و هزینه را به ایمیل{' '}
                <span dir="ltr">{email}</span> ارسال می‌کند.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef('');
                  setBrief('');
                }}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#B6FF2B]"
              >
                ثبت پروژه جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="text-xl font-bold text-white mb-2">
                فرم توضیح پروژه و دریافت برآورد فنی
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dev-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    نام و نام خانوادگی / شرکت *
                  </label>
                  <input
                    id="dev-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: کیانوش مرادی"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="dev-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    ایمیل *
                  </label>
                  <input
                    id="dev-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="founder@company.ir"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dev-type" className="block text-xs font-medium text-slate-300 mb-1.5">
                    نوع پروژه
                  </label>
                  <select
                    id="dev-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                  >
                    <option value="سامانه تحت وب و داشبورد اختصاصی">
                      سامانه تحت وب و داشبورد اختصاصی
                    </option>
                    <option value="طراحی API و بک‌اند مقیاس‌پذیر">
                      طراحی API و بک‌اند مقیاس‌پذیر
                    </option>
                    <option value="اتوماسیون و اسکریپت اختصاصی">
                      اتوماسیون و اسکریپت اختصاصی
                    </option>
                    <option value="بهینه‌سازی و بازطراحی پروژه موجود">
                      بهینه‌سازی و بازطراحی پروژه موجود
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="dev-budget" className="block text-xs font-medium text-slate-300 mb-1.5">
                    محدوده بودجه پیش‌بینی‌شده
                  </label>
                  <select
                    id="dev-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                  >
                    <option value="۱۰ تا ۲۰ میلیون تومان">۱۰ تا ۲۰ میلیون تومان</option>
                    <option value="۲۰ تا ۴۰ میلیون تومان">۲۰ تا ۴۰ میلیون تومان</option>
                    <option value="۴۰ تا ۸۰ میلیون تومان">۴۰ تا ۸۰ میلیون تومان</option>
                    <option value="بیش از ۸۰ میلیون تومان">بیش از ۸۰ میلیون تومان</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="dev-brief" className="block text-xs font-medium text-slate-300 mb-1.5">
                  شرح کامل پروژه، ماژول‌ها و اهداف *
                </label>
                <textarea
                  id="dev-brief"
                  rows={5}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="نقش‌های کاربری، امکانات کلیدی، سرویس‌های متصل و زمان‌بندی مدنظر را بنویسید..."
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
                className="w-full py-3.5 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
              >
                ارسال شرح پروژه برای بررسی فنی
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 surface-card rounded-2xl p-6 space-y-5">
          <h3 className="text-lg font-bold text-white">تعهد مهندسی ACCESS</h3>
          <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <li>۰۱. تحویل سورس‌کد کامل، ماژولار و قابل نگهداری توسط تیم شما</li>
            <li>۰۲. امنیت پیش‌فرض در احراز هویت، دیتابیس و مدیریت فایل‌ها</li>
            <li>۰۳. راهنمای استقرار کامل روی سرور اوبونتو با Nginx و PM2</li>
            <li>۰۴. جلسه دمو در پایان هر فاز توسعه پیش از تایید نهایی</li>
          </ul>
          <div className="pt-4 border-t border-white/10">
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              <span>گفتگوی مستقیم معماری پروژه در تلگرام (@Limoosp)</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
