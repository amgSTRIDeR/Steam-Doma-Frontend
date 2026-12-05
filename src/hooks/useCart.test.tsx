import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { CartProvider } from '../provider/CartProvider';
import { discountedGame, gameDetail } from '../test/fixtures/games';
import { useCart } from './useCart';

const wrapper = ({ children }: { children: ReactNode }) => <CartProvider>{children}</CartProvider>;

describe('useCart', () => {
  it('adds each game once and keeps only card fields', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.items).toEqual([]);

    act(() => result.current.addItem(gameDetail));
    act(() => result.current.addItem(gameDetail));
    act(() => result.current.addItem(discountedGame));

    expect(result.current.items.map(({ id }) => id)).toEqual([gameDetail.id, discountedGame.id]);
    expect(result.current.items[0]).not.toHaveProperty('screenshots');
    expect(result.current.hasItem(gameDetail.id)).toBe(true);
    expect(result.current.hasItem('missing')).toBe(false);

    act(() => result.current.removeItem(gameDetail.id));

    expect(result.current.hasItem(gameDetail.id)).toBe(false);
    expect(result.current.items.map(({ id }) => id)).toEqual([discountedGame.id]);
  });

  it('restores saved games after the provider is remounted', () => {
    const firstMount = renderHook(() => useCart(), { wrapper });
    act(() => firstMount.result.current.addItem(gameDetail));
    firstMount.unmount();

    const secondMount = renderHook(() => useCart(), { wrapper });
    expect(secondMount.result.current.items).toEqual([
      {
        id: gameDetail.id,
        name: gameDetail.name,
        headerImage: gameDetail.headerImage,
        genres: gameDetail.genres,
        isFree: gameDetail.isFree,
        priceMinor: gameDetail.priceMinor,
        originalCurrency: gameDetail.originalCurrency,
        discountPercent: gameDetail.discountPercent,
      },
    ]);
  });

  it('throws outside the provider', () => {
    expect(() => renderHook(() => useCart())).toThrow('useCart must be used within CartProvider');
  });
});
