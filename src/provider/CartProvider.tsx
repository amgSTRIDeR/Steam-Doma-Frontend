import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { CartContext, type CartItem } from '../context/CartContext';
import type { GameCardData } from '../types/game';

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);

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

  const value = useMemo(
    () => ({ items, addItem, hasItem: (gameId: string) => items.some(({ id }) => id === gameId) }),
    [items, addItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
