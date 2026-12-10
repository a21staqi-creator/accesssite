import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpLeft, Check, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, type PortfolioItem } from '../data/platformData';
import { ResilientImage } from '../components/ResilientImage';

const CATEGORIES = ['همه', 'سایت', 'فروشگاه', 'ربات تلگرام', 'کافه QR', 'پروژه اختصاصی'] as const;

export function PortfolioPage() {
  const [filter, setFilter] = useState<string>('همه');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filtered =
    filter === 'همه'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold text-[#B6FF2B]">
          آرشیو پروژه‌های تحویل‌شده
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          نمونه‌کارها و مطالعات موردی ACCESS
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          مجموعه‌ای از فروشگاه‌ها، وب‌سایت‌ها، ربات‌ها و سامانه‌های اختصاصی ساخته‌شده
          توسط تیم مهندسی و طراحی ما.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              filter === cat
                ? 'bg-[#B6FF2B] text-[#070709]'
                : 'bg-[#0F1116] text-slate-300 border border-white/10 hover:border-white/25'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="text-right group surface-card-hover rounded-2xl overflow-hidden flex flex-col h-full"
          >
            <div className="w-full overflow-hidden">
              <ResilientImage
                src={item.image}
                alt={item.title}
                fallbackTitle={item.title}
                aspectClass="aspect-[4/3]"
                className="group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="p-6 flex flex-col justify-between flex-1 gap-4 w-full">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.year}</span>
                </div>
                <h2 className="text-base font-bold text-white group-hover:text-[#B6FF2B] transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs font-semibold text-[#B6FF2B]">
                <span>{item.metric}</span>
                <ArrowUpLeft className="w-4 h-4 shrink-0" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Case Study Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <div className="surface-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs text-slate-400">
                  {selectedItem.category} · {selectedItem.client} · {selectedItem.year}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {selectedItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="بستن جزئیات نمونه‌کار"
                className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10">
              <ResilientImage
                src={selectedItem.image}
                alt={selectedItem.title}
                fallbackTitle={selectedItem.title}
                aspectClass="aspect-[16/9]"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#B6FF2B]/10 border border-[#B6FF2B]/30 text-sm font-semibold text-[#B6FF2B]">
              دستاورد کلیدی: {selectedItem.metric}
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedItem.summary}
            </p>

            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-white">اقلام تحویلی پروژه</h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {selectedItem.deliverables.map((del) => (
                  <li key={del} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#B6FF2B] shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 hover:text-white"
              >
                بستن
              </button>
              <Link
                to="/services/website"
                className="px-5 py-2.5 rounded-xl bg-[#B6FF2B] text-[#070709] text-xs font-bold"
              >
                سفارش پروژه مشابه
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
