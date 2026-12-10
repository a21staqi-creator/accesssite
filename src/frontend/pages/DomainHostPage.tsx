import React, { useState } from 'react';
import { Server, Globe, CheckCircle2, ArrowUpLeft } from 'lucide-react';
import { TELEGRAM_SUPPORT_URL } from '../data/platformData';
import { isValidDomainName, isValidEmail, isValidIranPhone } from '../utils/validators';
import { useToast } from '../context/ToastContext';

const EXTENSIONS = ['.ir', '.com', '.io', '.net', '.org', '.ai'];

const HOSTING_TIERS = [
  { id: 'host-shared', title: 'هاست وب‌سایت استاندارد (NVMe ۵ گیگابایت)', desc: 'مناسب سایت‌های شرکتی، شخصی و منوی دیجیتال' },
  { id: 'host-node', title: 'سرور ابری Node.js / Python (اوبونتو ۲۴.۰۴)', desc: 'مناسب فروشگاه‌ها، ربات تلگرام و پروژه‌های اختصاصی' },
  { id: 'host-dedicated', title: 'سرور اختصاصی پرقدرت', desc: 'مناسب سامانه‌های پرترافیک و پروژه‌های سازمانی' },
];

export function DomainHostPage() {
  const [domainName, setDomainName] = useState('');
  const [extension, setExtension] = useState('.ir');
  const [hostingTier, setHostingTier] = useState(HOSTING_TIERS[1].id);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedReq, setSubmittedReq] = useState<{
    id: string;
    fullDomain: string;
    tierTitle: string;
  } | null>(null);

  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isValidDomainName(domainName)) {
      setError('لطفاً نام دامنه را با حروف انگلیسی معتبر (بدون پسوند) وارد کنید.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('لطفاً یک آدرس ایمیل معتبر وارد نمایید.');
      return;
    }
    if (phone.trim() && !isValidIranPhone(phone)) {
      setError('شماره تماس وارد شده معتبر نیست.');
      return;
    }

    const tierObj =
      HOSTING_TIERS.find((t) => t.id === hostingTier) || HOSTING_TIERS[0];
    const reqId = `REQ-${Math.floor(10000 + Math.random() * 89999)}`;

    setSubmittedReq({
      id: reqId,
      fullDomain: `${domainName.trim().toLowerCase()}${extension}`,
      tierTitle: tierObj.title,
    });
    showToast('درخواست دامنه و هاست شما برای بررسی تیم فنی ثبت شد.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">
          ثبت درخواست زیرساخت (بررسی و تامین توسط تیم فنی)
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          ثبت درخواست خرید دامنه و هاست / سرور ابری
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          سرویس‌های دامنه و میزبانی در حال حاضر به‌صورت ثبت درخواست انجام می‌شوند تا
          تیم فنی ACCESS مناسب‌ترین سرور و دامنه را با هزینه دقیق برای شما استعلام
          و راه‌اندازی کند.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8">
          {submittedReq ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#B6FF2B]/15 border border-[#B6FF2B]/40 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-[#B6FF2B]" />
              </div>
              <h2 className="text-xl font-bold text-white">
                درخواست دامنه و هاست ثبت شد
              </h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                کد درخواست:{' '}
                <span className="font-mono-num text-[#B6FF2B] font-bold">
                  {submittedReq.id}
                </span>
                <br />
                دامنه درخواستی:{' '}
                <span dir="ltr" className="font-mono-num text-white font-semibold">
                  {submittedReq.fullDomain}
                </span>
                <br />
                سرویس میزبانی: {submittedReq.tierTitle}
              </p>
              <p className="text-xs text-slate-400">
                کارشناسان ما در پنل ادمین درخواست را بررسی کرده و نتیجه را به ایمیل
                شما اطلاع می‌دهند.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedReq(null);
                  setDomainName('');
                  setNotes('');
                }}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:border-[#B6FF2B]"
              >
                ثبت درخواست دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="dom-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                  نام دامنه پیشنهادی (فقط حروف انگلیسی) *
                </label>
                <div className="flex flex-col sm:flex-row gap-3" dir="ltr">
                  <input
                    id="dom-name"
                    type="text"
                    value={domainName}
                    onChange={(e) => setDomainName(e.target.value)}
                    placeholder="mybrand"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                    required
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {EXTENSIONS.map((ext) => (
                      <button
                        key={ext}
                        type="button"
                        onClick={() => setExtension(ext)}
                        className={`px-3 py-2 rounded-xl text-xs font-mono-num font-bold border transition-colors ${
                          extension === ext
                            ? 'bg-[#B6FF2B] text-[#070709] border-[#B6FF2B]'
                            : 'bg-[#070709] text-slate-300 border-white/15 hover:border-white/30'
                        }`}
                      >
                        {ext}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-slate-300">
                  انتخاب سطح میزبانی یا سرور
                </span>
                <div className="space-y-2.5">
                  {HOSTING_TIERS.map((tier) => {
                    const active = hostingTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setHostingTier(tier.id)}
                        className={`w-full text-right p-4 rounded-xl border transition-colors ${
                          active
                            ? 'bg-[#B6FF2B]/10 border-[#B6FF2B] text-white'
                            : 'bg-[#070709] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="text-sm font-bold">{tier.title}</div>
                        <div className="text-xs text-slate-400 mt-1">{tier.desc}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dom-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                    ایمیل *
                  </label>
                  <input
                    id="dom-email"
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
                  <label htmlFor="dom-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                    شماره تماس (اختیاری)
                  </label>
                  <input
                    id="dom-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09123456789"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white text-left focus:outline-none focus:border-[#B6FF2B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="dom-notes" className="block text-xs font-medium text-slate-300 mb-1.5">
                  توضیحات تکمیلی (لوکیشن سرور، سیستم‌عامل یا نیازهای خاص)
                </label>
                <textarea
                  id="dom-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثلاً: سرور ایران یا آلمان، نیاز به نصب Nginx و SSL..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#070709] border border-white/15 text-sm text-white focus:outline-none focus:border-[#B6FF2B]"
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
                ثبت درخواست دامنه و هاست
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Globe className="w-5 h-5 text-[#B6FF2B]" />
              <h3 className="text-base font-bold text-white">چرا ثبت درخواست؟</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              انتخاب اشتباه هاست یا سرور باعث کندی سایت و هزینه‌های اضافی می‌شود. ما
              پس از دریافت درخواست، آزاد بودن دامنه و بهترین پلن میزبانی متناسب با
              پروژه شما را پیشنهاد می‌دهیم.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Server className="w-5 h-5 text-[#B6FF2B]" />
              <h3 className="text-base font-bold text-white">تنظیمات کامل روی سرور</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              کانفیگ رکوردهای DNS، نصب وب‌سرور Nginx، فعال‌سازی گواهی SSL رایگان و
              اتصال به پروژه شما توسط تیم فنی انجام می‌شود.
            </p>
            <a
              href={TELEGRAM_SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B6FF2B] hover:underline"
            >
              <span>استعلام فوری از طریق تلگرام (@Limoosp)</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
