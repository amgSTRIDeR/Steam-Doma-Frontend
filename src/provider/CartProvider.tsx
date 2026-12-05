import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CartContext, type CartItem } from '../context/CartContext';
import type { GameCardData } from '../types/game';

const CART_STORAGE_KEY = 'steam-doma-cart-v1';

interface CartProviderProps {
  children: ReactNode;
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string';
}

function isNullableNumber(value: unknown): value is number | null {
  return value === null || (typeof value === 'number' && Number.isFinite(value));
}

function isStoredCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    isNullableString(item.headerImage) &&
    Array.isArray(item.genres) &&
    item.genres.every(
      (genre) =>
        typeof genre === 'object' &&
        genre !== null &&
        'name' in genre &&
        typeof genre.name === 'string',
    ) &&
    (item.isFree === null || typeof item.isFree === 'boolean') &&
    isNullableNumber(item.priceMinor) &&
    isNullableString(item.originalCurrency) &&
    isNullableNumber(item.discountPercent)
  );
}

function readStoredItems(): CartItem[] {
  if (typeof window === 'undefined') return [];

  let serialized: string | null;
  try {
    serialized = window.localStorage.getItem(CART_STORAGE_KEY);
  } catch (error) {
    console.error('[Cart] Unable to read the saved cart from localStorage.', error);
    return [];
  }

  if (!serialized) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch (error) {
    console.error('[Cart] The saved cart contains invalid JSON.', error);
    return [];
  }

  if (!Array.isArray(parsed) || !parsed.every(isStoredCartItem)) {
    console.error('[Cart] The saved cart has an invalid format and was ignored.');
    return [];
  }

  return parsed;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(readStoredItems);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('[Cart] Unable to save the cart to localStorage.', error);
    }
  }, [items]);

  const addItem = useCallback((game: GameCardData) => {
    const item: CartItem = {
      id: game.id,
      name: game.name,
      headerImage: game.headerImage,
      genres: game.genres,
      isFree: game.isFree,
      priceMinor: game.priceMinor,
      originalCurrency: game.originalCurrency,
      discountPercent: game.discountPercent,
    };
    setItems((current) =>
      current.some(({ id }) => id === item.id) ? current : [...current, item],
    );
  }, []);

  const removeItem = useCallback((gameId: string) => {
    setItems((current) => current.filter(({ id }) => id !== gameId));
  }, []);

  const hasItem = useCallback((gameId: string) => items.some(({ id }) => id === gameId), [items]);

  const value = useMemo(
    () => ({ items, addItem, removeItem, hasItem }),
    [items, addItem, removeItem, hasItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
