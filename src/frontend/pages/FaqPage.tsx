import React, { useState } from 'react';
import { ChevronDown, Search, ArrowUpLeft } from 'lucide-react';
import { FAQ_ITEMS, TELEGRAM_SUPPORT_URL } from '../data/platformData';

const FAQ_CATS = ['همه', 'عمومی', 'طراحی سایت', 'ربات و سرور', 'پرداخت و پشتیبانی'];

export function FaqPage() {
  const [category, setCategory] = useState('همه');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchCat = category === 'همه' || item.category === category;
    const matchQuery =
      !query.trim() ||
      item.question.includes(query.trim()) ||
      item.answer.includes(query.trim());
    return matchCat && matchQuery;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">مرکز راهنمای ACCESS</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          سوالات متداول
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          پاسخ پرسش‌های رایج درباره فرآیند سفارش، کدنویسی، پرداخت کارت‌به‌کارت و
          پشتیبانی پروژه‌ها.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در سوالات..."
            aria-label="جستجو در سوالات متداول"
            className="w-full pr-11 pl-4 py-3 rounded-xl bg-[#0F1116] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B6FF2B]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {FAQ_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                category === cat
                  ? 'bg-[#B6FF2B] text-[#070709]'
                  : 'bg-[#0F1116] text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="surface-card rounded-2xl p-8 text-center text-sm text-slate-400">
            سوالی مطابق جستجوی شما یافت نشد.
          </div>
        ) : (
          filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="surface-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full px-6 py-4 text-right flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-white hover:text-[#B6FF2B] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B6FF2B]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-3 border-t border-white/5 text-sm text-slate-300 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="surface-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-white">پاسخ خود را پیدا نکردید؟</h2>
          <p className="text-xs text-slate-400 mt-1">
            مستقیماً با پشتیبانی ACCESS در تلگرام گفتگو کنید.
          </p>
        </div>
        <a
          href={TELEGRAM_SUPPORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B6FF2B] text-[#070709] text-xs font-bold whitespace-nowrap shrink-0"
        >
          <span>گفتگو در تلگرام (@Limoosp)</span>
          <ArrowUpLeft className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
