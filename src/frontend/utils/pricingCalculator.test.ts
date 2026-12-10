import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLineSubtotal,
  calculateCartTotals,
  type CartLineItem,
} from './pricingCalculator';
import {
  isValidEmail,
  isValidIranPhone,
  isValidDomainName,
  validatePasswordStrength,
} from './validators';

const sampleItem: CartLineItem = {
  id: 'item-1',
  serviceSlug: 'website',
  serviceTitle: 'طراحی سایت شرکتی',
  packageName: 'پکیج حرفه‌ای',
  unitPrice: 12_000_000,
  quantity: 1,
  addonsTotal: 2_500_000,
  addonsLabels: ['طراحی چندزبانه'],
  configSummary: 'نوع: شرکتی · پکیج: حرفه‌ای',
};

test('calculates line item subtotal with addons and quantity', () => {
  assert.equal(calculateLineSubtotal(sampleItem), 14_500_000);
  assert.equal(
    calculateLineSubtotal({ ...sampleItem, quantity: 2 }),
    29_000_000,
  );
});

test('applies ACCESS10 percent coupon with cap', () => {
  const res = calculateCartTotals([sampleItem], 'access10');
  assert.equal(res.subtotal, 14_500_000);
  assert.equal(res.discount, 1_450_000);
  assert.equal(res.total, 13_050_000);
  assert.equal(res.couponError, null);

  const bigItem = { ...sampleItem, unitPrice: 50_000_000, addonsTotal: 0 };
  const capped = calculateCartTotals([bigItem], 'ACCESS10');
  assert.equal(capped.discount, 3_000_000);
  assert.equal(capped.total, 47_000_000);
});

test('rejects invalid coupon or below minimum threshold', () => {
  const invalid = calculateCartTotals([sampleItem], 'FAKE99');
  assert.equal(invalid.discount, 0);
  assert.ok(invalid.couponError);

  const smallItem = { ...sampleItem, unitPrice: 500_000, addonsTotal: 0 };
  const belowMin = calculateCartTotals([smallItem], 'BEYOND500');
  assert.equal(belowMin.discount, 0);
  assert.ok(belowMin.couponError);
});

test('validates email, Iranian mobile numbers (with Persian digits), domains, and passwords', () => {
  assert.equal(isValidEmail('founder@access.ir'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  assert.equal(isValidIranPhone('09123456789'), true);
  assert.equal(isValidIranPhone('۰۹۱۲۳۴۵۶۷۸۹'), true);
  assert.equal(isValidIranPhone('12345'), false);

  assert.equal(isValidDomainName('access-studio'), true);
  assert.equal(isValidDomainName('-bad'), false);

  assert.equal(validatePasswordStrength('Abcd1234').valid, true);
  assert.equal(validatePasswordStrength('1234').valid, false);
});
