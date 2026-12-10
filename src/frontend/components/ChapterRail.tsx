import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigationTransition } from '../context/NavigationContext';

interface ChapterItem {
  id: string;
  label: string;
}

const HOME_CHAPTERS: ChapterItem[] = [
  { id: 'scene-hero', label: 'ورود' },
  { id: 'scene-tunnel', label: 'تونل' },
  { id: 'scene-manifesto', label: 'بیانیه' },
  { id: 'scene-services', label: 'خدمات' },
  { id: 'scene-portfolio', label: 'نمونه‌کار' },
  { id: 'scene-trust', label: 'اعتماد' },
  { id: 'scene-finale', label: 'شروع' },
];

export function ChapterRail() {
  const location = useLocation();
  const { lenisRef, capabilities } = useNavigationTransition();
  const [activeId, setActiveId] = useState<string>('scene-hero');

  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) return;

    const updateActiveChapter = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 900;

      if (y < vh * 0.45) {
        setActiveId('scene-hero');
        return;
      }

      const postHeroIds = HOME_CHAPTERS.slice(2).map((c) => c.id);
      let current = 'scene-tunnel';
      for (const id of postHeroIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.48) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveChapter();
    window.addEventListener('scroll', updateActiveChapter, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveChapter);
  }, [isHome, location.pathname]);

  if (!isHome || !capabilities.enableCustomCursor) return null;

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="ریل فصل‌های سفر ACCESS"
      className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-2.5 select-none"
    >
      <div className="rounded-2xl border border-white/10 bg-[#07080B]/80 px-2.5 py-3 flex flex-col gap-2.5">
        {HOME_CHAPTERS.map((chapter, idx) => {
          const active = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              className="group flex items-center gap-2 text-left transition-colors"
              aria-label={`پرش به بخش ${chapter.label}`}
              aria-current={active ? 'location' : undefined}
            >
              <span
                className={`block h-[2px] rounded-full transition-all duration-200 ${
                  active
                    ? 'w-5 bg-[#A3FF00] shadow-[0_0_8px_#A3FF00]'
                    : 'w-2.5 bg-slate-600 group-hover:w-4 group-hover:bg-slate-300'
                }`}
              />
              <span
                className={`text-[11px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#A3FF00]'
                    : 'text-slate-500 group-hover:text-slate-200'
                }`}
              >
                0{idx + 1} · {chapter.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
