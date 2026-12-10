import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  type CartLineItem,
  calculateCartTotals,
} from '../utils/pricingCalculator';

const CART_STORAGE_KEY = 'access_cart_items_v1';
const COUPON_STORAGE_KEY = 'access_cart_coupon_v1';

interface CartContextValue {
  items: CartLineItem[];
  couponCode: string;
  addItem: (item: Omit<CartLineItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { valid: boolean; error: string | null };
  clearCoupon: () => void;
  totals: ReturnType<typeof calculateCartTotals>;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function readInitialCart(): CartLineItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialCoupon(): string {
  try {
    return localStorage.getItem(COUPON_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>(readInitialCart);
  const [couponCode, setCouponCode] = useState<string>(readInitialCoupon);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(COUPON_STORAGE_KEY, couponCode);
    } catch {
      // Ignore storage quota errors
    }
  }, [couponCode]);

  const addItem = useCallback((item: Omit<CartLineItem, 'id'>) => {
    const id = `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setItems((prev) => [...prev, { ...item, id }]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: safeQty } : item)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponCode('');
  }, []);

  const applyCoupon = useCallback(
    (code: string) => {
      const result = calculateCartTotals(items, code);
      if (result.couponError) {
        return { valid: false, error: result.couponError };
      }
      setCouponCode(code.trim().toUpperCase());
      return { valid: true, error: null };
    },
    [items],
  );

  const clearCoupon = useCallback(() => {
    setCouponCode('');
  }, []);

  const totals = calculateCartTotals(items, couponCode);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        couponCode,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyCoupon,
        clearCoupon,
        totals,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
