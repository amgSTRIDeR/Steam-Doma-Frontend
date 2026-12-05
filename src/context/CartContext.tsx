import { createContext } from 'react';
import type { GameCardData } from '../types/game';

export type CartItem = GameCardData;

export interface CartContextValue {
  items: CartItem[];
  addItem: (game: GameCardData) => void;
  removeItem: (gameId: string) => void;
  hasItem: (gameId: string) => boolean;
}

export const CartContext = createContext<CartContextValue | null>(null);
