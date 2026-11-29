import type { GamePriceFields } from '../types/game';

const DEFAULT_CURRENCY = 'USD';

export function formatPrice(minor: number, currency: string | null = DEFAULT_CURRENCY): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency ?? DEFAULT_CURRENCY,
    }).format(minor / 100);
  } catch {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: DEFAULT_CURRENCY,
    }).format(minor / 100);
  }
}

export interface GamePrice {
  isFree: boolean;
  current: string | null;
  original: string | null;
  discountPercent: number | null;
}

export function getGamePrice({
  isFree,
  priceMinor,
  originalCurrency,
  discountPercent,
}: GamePriceFields): GamePrice {
  if (isFree || priceMinor === 0) {
    return { isFree: true, current: null, original: null, discountPercent: null };
  }
  if (priceMinor == null) {
    return { isFree: false, current: null, original: null, discountPercent: null };
  }

  const hasDiscount = discountPercent != null && discountPercent > 0 && discountPercent < 100;
  const originalMinor = hasDiscount ? Math.round(priceMinor / (1 - discountPercent / 100)) : null;

  return {
    isFree: false,
    current: formatPrice(priceMinor, originalCurrency),
    original: originalMinor == null ? null : formatPrice(originalMinor, originalCurrency),
    discountPercent: hasDiscount ? discountPercent : null,
  };
}
