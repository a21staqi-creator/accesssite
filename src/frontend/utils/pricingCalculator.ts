export interface CartLineItem {
  id: string;
  serviceSlug: string;
  serviceTitle: string;
  packageName: string;
  unitPrice: number;
  quantity: number;
  addonsTotal: number;
  addonsLabels: string[];
  notes?: string;
  configSummary: string;
}

export interface DiscountRule {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  maxDiscount?: number;
  description: string;
}

export const PREVIEW_DISCOUNT_RULES: DiscountRule[] = [
  {
    code: 'ACCESS10',
    type: 'percent',
    value: 10,
    minOrder: 1_000_000,
    maxDiscount: 3_000_000,
    description: '۱۰٪ تخفیف خوش‌آمدگویی ACCESS تا سقف ۳ میلیون تومان',
  },
  {
    code: 'BEYOND500',
    type: 'fixed',
    value: 500_000,
    minOrder: 3_000_000,
    description: '۵۰۰ هزار تومان تخفیف برای سفارش‌های بالای ۳ میلیون تومان',
  },
];

export function calculateLineSubtotal(item: CartLineItem): number {
  const qty = Math.max(1, Math.floor(item.quantity));
  const unit = Math.max(0, item.unitPrice);
  const addons = Math.max(0, item.addonsTotal);
  return (unit + addons) * qty;
}

export function calculateCartTotals(
  items: CartLineItem[],
  couponCode?: string,
): {
  subtotal: number;
  discount: number;
  total: number;
  appliedRule: DiscountRule | null;
  couponError: string | null;
} {
  const subtotal = items.reduce(
    (sum, item) => sum + calculateLineSubtotal(item),
    0,
  );

  const cleanedCode = (couponCode || '').trim().toUpperCase();
  if (!cleanedCode) {
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      appliedRule: null,
      couponError: null,
    };
  }

  const rule = PREVIEW_DISCOUNT_RULES.find((r) => r.code === cleanedCode);
  if (!rule) {
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      appliedRule: null,
      couponError: 'کد تخفیف وارد شده معتبر نیست.',
    };
  }

  if (subtotal < rule.minOrder) {
    return {
      subtotal,
      discount: 0,
      total: subtotal,
      appliedRule: null,
      couponError: 'حداقل مبلغ سبد خرید برای این کد تخفیف رعایت نشده است.',
    };
  }

  let discount =
    rule.type === 'percent'
      ? Math.round((subtotal * rule.value) / 100)
      : rule.value;

  if (rule.maxDiscount !== undefined) {
    discount = Math.min(discount, rule.maxDiscount);
  }
  discount = Math.min(discount, subtotal);

  return {
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount),
    appliedRule: rule,
    couponError: null,
  };
}
