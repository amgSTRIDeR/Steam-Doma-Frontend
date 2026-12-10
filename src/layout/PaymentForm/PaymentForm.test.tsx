import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import PaymentForm from './PaymentForm';

describe('PaymentForm', () => {
  it('renders the payment form', () => {
    render(<PaymentForm />);

    expect(screen.getByRole('form', { name: 'payment-form' })).toBeInTheDocument();
  });

  it('renders all input fields', () => {
    render(<PaymentForm />);

    expect(screen.getByLabelText('payment.cardholderName.label')).toBeInTheDocument();
    expect(screen.getByLabelText('payment.cardNumber.label')).toBeInTheDocument();
    expect(screen.getByLabelText('payment.expiryDate.label')).toBeInTheDocument();
    expect(screen.getByLabelText('payment.cvc.label')).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    render(<PaymentForm />);

    expect(screen.getByRole('button', { name: 'payment.submitButton' })).toBeInTheDocument();
  });

  it('updates cardholder name when user types', async () => {
    const user = userEvent.setup();
    render(<PaymentForm />);

    const nameInput = screen.getByLabelText('payment.cardholderName.label');

    await user.type(nameInput, 'John Smith');

    expect(nameInput).toHaveValue('John Smith');
  });

  it('formats card number with spaces after every four digits', async () => {
    const user = userEvent.setup();
    render(<PaymentForm />);

    const cardInput = screen.getByLabelText('payment.cardNumber.label');

    await user.type(cardInput, '1234567812345678');

    expect(cardInput).toHaveValue('1234 5678 1234 5678');
  });

  it('removes non-digit characters from card number', async () => {
    const user = userEvent.setup();
    render(<PaymentForm />);

    const cardInput = screen.getByLabelText('payment.cardNumber.label');

    await user.type(cardInput, '1234-abcd5678');

    expect(cardInput).toHaveValue('1234 5678');
  });
});
