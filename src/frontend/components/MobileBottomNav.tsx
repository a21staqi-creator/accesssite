import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Grid, ShoppingBag, Tag, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function MobileBottomNav() {
  const { itemCount } = useCart();

  return (
    <nav
      aria-label="نوار دسترسی سریع موبایل"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#070709]/98 border-t border-white/10 h-14 px-2 grid grid-cols-5 items-center"
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-[#B6FF2B]' : 'text-slate-400'
          }`
        }
      >
        <Home className="w-4 h-4" />
        <span>خانه</span>
      </NavLink>

      <NavLink
        to="/services/website"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-[#B6FF2B]' : 'text-slate-400'
          }`
        }
      >
        <Grid className="w-4 h-4" />
        <span>خدمات</span>
      </NavLink>

      <NavLink
        to="/pricing"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-[#B6FF2B]' : 'text-slate-400'
          }`
        }
      >
        <Tag className="w-4 h-4" />
        <span>قیمت‌ها</span>
      </NavLink>

      <NavLink
        to="/cart"
        className={({ isActive }) =>
          `relative flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-[#B6FF2B]' : 'text-slate-400'
          }`
        }
      >
        <div className="relative">
          <ShoppingBag className="w-4 h-4" />
          {itemCount > 0 && (
            <span className="absolute -top-1.5 -left-2 min-w-[16px] h-4 px-1 rounded-full bg-[#B6FF2B] text-[#070709] text-[10px] font-bold flex items-center justify-center tabular-nums">
              {itemCount}
            </span>
          )}
        </div>
        <span>سبد خرید</span>
      </NavLink>

      <NavLink
        to="/login"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-[#B6FF2B]' : 'text-slate-400'
          }`
        }
      >
        <User className="w-4 h-4" />
        <span>حساب</span>
      </NavLink>
    </nav>
  );
}
