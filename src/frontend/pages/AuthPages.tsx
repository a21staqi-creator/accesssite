import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/Logo';
import { isValidEmail, validatePasswordStrength } from '../utils/validators';
import { useToast } from '../context/ToastContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('لطفاً ایمیل معتبر خود را وارد کنید.');
      return;
    }
    if (password.length < 6) {
      setError('لطفاً رمز عبور خود را وارد نمایید.');
      return;
    }
    setSubmitted(true);
    showToast('اطلاعات ورود اعتبارسنجی شد.', 'info');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center gap-2">
          <Logo size="sm" variant="full" animated />
          <h1 className="text-xl font-bold text-white mt-2">ورود به حساب کاربری</h1>
          <p className="text-xs text-slate-400">
            برای مدیریت سفارش‌ها، کیف پول و تیکت‌ها وارد شوید
          </p>
        </div>

        {submitted ? (
          <div className="p-5 rounded-xl bg-[#B6FF2B]/10 border border-[#B6FF2B]/30 text-center space-y-3">
            <CheckCircle2 className="w-7 h-7 text-[#B6FF2B] mx-auto" />
            <p className="text-sm font-semibold text-white">
              فرم ورود آماده اتصال به سرور احراز هویت است
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              در مرحله دوم، سیستم احراز هویت واقعی با SQLite، هش bcrypt و تایید
              ایمیل به این صفحه متصل خواهد شد.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              بازگشت به فرم
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                ایمیل
              </label>
              <input
                id="login-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.ir"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-pass" className="text-xs font-medium text-slate-300">
                  رمز عبور
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-[#B6FF2B] hover:underline"
                >
                  فراموشی رمز عبور
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-pass"
                  type={showPass ? 'text' : 'password'}
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={showPass ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-400 font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
            >
              ورود به پنل کاربری
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-white/10 text-center text-xs text-slate-400">
          هنوز حساب ندارید؟{' '}
          <Link to="/register" className="text-[#B6FF2B] font-semibold hover:underline">
            ثبت‌نام در ACCESS
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim()) {
      setError('لطفاً نام و نام خانوادگی را وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً ایمیل معتبر وارد کنید.');
      return;
    }
    const passCheck = validatePasswordStrength(password);
    if (!passCheck.valid) {
      setError(passCheck.message || 'رمز عبور معتبر نیست.');
      return;
    }

    setSubmitted(true);
    showToast('اطلاعات ثبت‌نام بررسی شد.', 'success');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center gap-2">
          <Logo size="sm" variant="full" animated />
          <h1 className="text-xl font-bold text-white mt-2">ساخت حساب کاربری</h1>
          <p className="text-xs text-slate-400">
            پس از ثبت‌نام، لینک تایید به ایمیل شما ارسال می‌شود
          </p>
        </div>

        {submitted ? (
          <div className="p-5 rounded-xl bg-[#B6FF2B]/10 border border-[#B6FF2B]/30 text-center space-y-3">
            <CheckCircle2 className="w-7 h-7 text-[#B6FF2B] mx-auto" />
            <p className="text-sm font-semibold text-white">
              فرم ثبت‌نام آماده اتصال به بک‌اند است
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              در مرحله دوم، ثبت کاربر در SQLite و ارسال ایمیل تایید HTML برند
              ACCESS فعال خواهد شد.
            </p>
            <Link
              to="/login"
              className="inline-block text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              رفتن به صفحه ورود
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="reg-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                نام و نام خانوادگی
              </label>
              <input
                id="reg-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="مثلاً: آرش محمدی"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                ایمیل
              </label>
              <input
                id="reg-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.ir"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                required
              />
            </div>

            <div>
              <label htmlFor="reg-pass" className="block text-xs font-medium text-slate-300 mb-1.5">
                رمز عبور (حداقل ۸ کاراکتر، شامل حرف انگلیسی و عدد)
              </label>
              <div className="relative">
                <input
                  id="reg-pass"
                  type={showPass ? 'text' : 'password'}
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  aria-label={showPass ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-400 font-medium">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
            >
              ثبت‌نام و دریافت ایمیل تایید
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-white/10 text-center text-xs text-slate-400">
          قبلاً ثبت‌نام کرده‌اید؟{' '}
          <Link to="/login" className="text-[#B6FF2B] font-semibold hover:underline">
            ورود به حساب
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!isValidEmail(email)) {
      setError('لطفاً ایمیل معتبر خود را وارد کنید.');
      return;
    }
    setSent(true);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center gap-3">
          <Logo size="sm" variant="full" animated />
          <h1 className="text-xl font-bold text-white mt-1">بازیابی رمز عبور</h1>
          <p className="text-xs text-slate-400">
            ایمیل ثبت‌شده خود را وارد کنید تا لینک بازنشانی ارسال شود
          </p>
        </div>

        {sent ? (
          <div className="p-5 rounded-xl bg-[#B6FF2B]/10 border border-[#B6FF2B]/30 text-center space-y-3">
            <CheckCircle2 className="w-7 h-7 text-[#B6FF2B] mx-auto" />
            <p className="text-sm font-semibold text-white">درخواست ثبت شد</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              پس از اتصال بک‌اند ایمیل در مرحله دوم، لینک بازیابی رمز به{' '}
              <span dir="ltr">{email}</span> ارسال خواهد شد.
            </p>
            <Link
              to="/login"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              <span>بازگشت به ورود</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="fp-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                ایمیل حساب کاربری
              </label>
              <input
                id="fp-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.ir"
                className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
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
              className="w-full py-3 rounded-xl bg-[#B6FF2B] text-[#070709] text-sm font-bold lime-glow-btn"
            >
              ارسال لینک بازیابی
            </button>
          </form>
        )}

        <div className="pt-4 border-t border-white/10 text-center text-xs text-slate-400">
          <Link to="/login" className="text-slate-300 hover:text-[#B6FF2B]">
            بازگشت به صفحه ورود
          </Link>
        </div>
      </div>
    </div>
  );
}
