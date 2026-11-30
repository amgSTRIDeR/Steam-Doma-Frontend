import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { GameCardData } from '../../types/game';

interface CartSummaryProps {
  games: GameCardData[];
}

export default function CartSummary({ games }: CartSummaryProps) {
  const { t } = useTranslation();

  const totalPriceMinor = games.reduce((sum, game) => {
    if (game.isFree || game.priceMinor == null) return sum;

    const discountedPrice = game.discountPercent
      ? Math.round(game.priceMinor * (1 - game.discountPercent / 100))
      : game.priceMinor;

    return sum + discountedPrice;
  }, 0);

  const currency = games[0]?.originalCurrency ?? 'USD';

  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(totalPriceMinor / 100);

  return (
    <aside className="cart__summary">
      <h2 className="cart__summary-title">{t('cart.summaryTitle', 'Итог заказа')}</h2>

      <div className="cart__summary-rows">
        <div className="cart__summary-row">
          <span className="cart__summary-label">
            {t('cart.summaryGames', 'Игры')} ({games.length})
          </span>
          <span className="cart__summary-value">{formattedTotal}</span>
        </div>

        <div className="cart__summary-row cart__summary-row--total">
          <span className="cart__summary-label">{t('cart.summaryTotal', 'Сумма к оплате')}</span>
          <span className="cart__summary-total-price">{formattedTotal}</span>
        </div>
      </div>

      <button
        type="button"
        className="cart__checkout-btn"
        disabled={games.length === 0}
        onClick={() => {
          // Handle checkout
        }}
      >
        {/* Replace with <Icon name="icon-bag" /> if you have one in your Icon sprite */}
        <svg
          className="cart__checkout-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <span>{t('cart.checkoutBtn', 'Оформить заказ')}</span>
      </button>

      <p className="cart__disclaimer">
        {t(
          'cart.disclaimer',
          'Демонстрационный учебный магазин.\nРеальные платежи не выполняются.',
        )}
      </p>

      <Link to="/catalog" className="cart__continue-btn">
        {t('cart.continueShopping', 'Продолжить покупки')}
      </Link>
    </aside>
  );
}
