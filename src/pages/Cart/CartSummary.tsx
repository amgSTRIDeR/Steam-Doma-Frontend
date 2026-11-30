import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { GameCardData } from '../../types/game';
import Button from '../../components/Button/Button';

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
          <span className="cart__summary-label-total">
            {t('cart.summaryTotal', 'Сумма к оплате')}
          </span>
          <span className="cart__summary-total-price">{formattedTotal}</span>
        </div>
      </div>

      <Button
        variant="primary"
        className="cart__summary-btn"
        icon="icon-shopping-bag"
        onClick={() => {
          // Handle checkout
        }}
      >
        {t('cart.checkoutBtn')}
      </Button>

      <p className="cart__disclaimer">{t('cart.disclaimer')}</p>

      <Link to="/catalog" className="cart__continue-btn">
        {t('cart.continueShopping')}
      </Link>
    </aside>
  );
}
