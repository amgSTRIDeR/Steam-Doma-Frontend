import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CartSummary from './CartSummary';
import { beforeAll } from 'vitest';
import userEvent from '@testing-library/user-event';

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };

  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
  };
});

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe('Cart Summary', () => {
  it('renders without errors', () => {
    render(
      <MemoryRouter>
        <CartSummary games={[]} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: 'cart.summaryTitle' }),
    ).toBeInTheDocument();
  });

  it('does not render modal initially', () => {
    render(
      <MemoryRouter>
        <CartSummary games={[]} />
      </MemoryRouter>,
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders modal when submit button was clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CartSummary games={[]} />
      </MemoryRouter>,
    );

    const submitBtn = screen.getByRole('button', { name: 'cart.checkoutBtn' });

    await user.click(submitBtn);

    expect(screen.queryByRole('dialog')).toBeInTheDocument();
  });

  it('renders form element with input when submit button was clicked', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CartSummary games={[]} />
      </MemoryRouter>,
    );

    const submitBtn = screen.getByRole('button', { name: 'cart.checkoutBtn' });

    await user.click(submitBtn);

    expect(screen.queryByRole('form', { name: 'payment-form' })).toBeInTheDocument();

    expect(screen.queryByLabelText('payment.cardholderName.label')).toBeInTheDocument();

    expect(screen.queryByLabelText('payment.cardNumber.label')).toBeInTheDocument();
    expect(screen.queryByLabelText('payment.expiryDate.label')).toBeInTheDocument();
    expect(screen.queryByLabelText('payment.cvc.label')).toBeInTheDocument();
  });
});
