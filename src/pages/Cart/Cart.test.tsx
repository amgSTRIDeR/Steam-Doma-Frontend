import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { fireEvent } from '@testing-library/react';
import Cart from './Cart';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('Cart', () => {
  it('renders without errors', () => {
    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'cart.title' })).toBeInTheDocument();
    expect(screen.getByText('.hack//G.U. Last Recode')).toBeInTheDocument();
    expect(screen.getByText('//signal.')).toBeInTheDocument();
  });

  it('removes a game when clicking the remove button', () => {
    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>,
    );

    const removeButtons = screen.getAllByRole('button', { name: 'cart.remove' });
    expect(removeButtons).toHaveLength(2);

    fireEvent.click(removeButtons[0]);

    expect(screen.queryByText('.hack//G.U. Last Recode')).not.toBeInTheDocument();
    expect(screen.getByText('//signal.')).toBeInTheDocument();
    expect(screen.getByText('1 cart.subtitle')).toBeInTheDocument();
  });

  it('updates the order summary total when an item is removed', () => {
    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>,
    );

    expect(screen.getAllByText('$56.69').length).toBeGreaterThan(0);

    const removeButtons = screen.getAllByRole('button', { name: 'cart.remove' });
    fireEvent.click(removeButtons[0]);

    expect(screen.getAllByText('$6.70').length).toBeGreaterThan(0);
  });
});
