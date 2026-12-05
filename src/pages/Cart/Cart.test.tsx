import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { fireEvent } from '@testing-library/react';
import { CartProvider } from '../../provider/CartProvider';
import { useCart } from '../../hooks/useCart';
import { gameDetail } from '../../test/fixtures/games';
import Cart from './Cart';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

function CartControls() {
  const { addItem } = useCart();

  return (
    <button type="button" onClick={() => addItem(gameDetail)}>
      test.addGame
    </button>
  );
}

function renderCart() {
  return render(
    <CartProvider>
      <MemoryRouter>
        <CartControls />
        <Cart />
      </MemoryRouter>
    </CartProvider>,
  );
}

describe('Cart', () => {
  it('shows an empty state when no games have been added', () => {
    renderCart();

    expect(screen.getByRole('heading', { level: 1, name: 'cart.title' })).toBeInTheDocument();
    expect(screen.getByText('cart.emptyTitle')).toBeInTheDocument();
  });

  it('renders games added to the shared cart and removes them from cart state', () => {
    renderCart();
    fireEvent.click(screen.getByRole('button', { name: 'test.addGame' }));

    expect(screen.getByText(gameDetail.name)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'cart.remove' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'cart.remove' }));

    expect(screen.queryByText(gameDetail.name)).not.toBeInTheDocument();
    expect(screen.getByText('cart.emptyTitle')).toBeInTheDocument();
  });
});
