import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { GameCardData } from '../../types/game';
import CheckoutForm from '../../layout/Checkout/CheckoutForm';
import Modal from '../../components/Modal/Modal';
import PaymentForm from '../../layout/PaymentForm/PaymentForm';

interface CartSummaryProps {
  readonly games: GameCardData[];
}

export default function CartSummary({ games }: CartSummaryProps) {
  const { t } = useTranslation();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleSubmit = () => {
    setIsCheckoutOpen(true);
  };

  const handleModalClose = () => {
    setIsCheckoutOpen(false);
  };

  return (
    <div className="cart__summary">
      <h2 className="cart__summary-title">{t('cart.summaryTitle')}</h2>
      <CheckoutForm games={games} handleSubmit={handleSubmit} />
      <Link to="/catalog" className="cart__continue-btn">
        {t('cart.continueShopping')}
      </Link>

      <Modal
        open={isCheckoutOpen}
        onClose={handleModalClose}
        title={t('cart.summaryTitle')}
        closeLabel="x"
      >
        <PaymentForm />
      </Modal>
    </div>
  );
}
