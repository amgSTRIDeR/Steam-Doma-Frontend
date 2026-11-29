import { describe, expect, it } from 'vitest';
import { formatPrice, getGamePrice } from './price';

describe('formatPrice', () => {
  it('formats minor units as currency and falls back to USD', () => {
    expect(formatPrice(999)).toBe('$9.99');
    expect(formatPrice(1500, 'EUR')).toBe('€15.00');
    expect(formatPrice(999, null)).toBe('$9.99');
    expect(formatPrice(999, 'not-a-currency')).toBe('$9.99');
  });
});

describe('getGamePrice', () => {
  const base = { isFree: false, originalCurrency: 'USD', discountPercent: null };

  it('treats free and zero-priced games as free', () => {
    expect(getGamePrice({ ...base, isFree: true, priceMinor: null }).isFree).toBe(true);
    expect(getGamePrice({ ...base, priceMinor: 0 }).isFree).toBe(true);
  });

  it('returns no price when it is unknown', () => {
    expect(getGamePrice({ ...base, priceMinor: null })).toEqual({
      isFree: false,
      current: null,
      original: null,
      discountPercent: null,
    });
  });

  it('derives the pre-discount price from the discounted one', () => {
    expect(getGamePrice({ ...base, priceMinor: 999, discountPercent: 75 })).toEqual({
      isFree: false,
      current: '$9.99',
      original: '$39.96',
      discountPercent: 75,
    });
  });

  it('ignores empty or invalid discounts', () => {
    expect(getGamePrice({ ...base, priceMinor: 999, discountPercent: 0 }).original).toBeNull();
    expect(getGamePrice({ ...base, priceMinor: 999, discountPercent: 100 }).original).toBeNull();
  });
});
