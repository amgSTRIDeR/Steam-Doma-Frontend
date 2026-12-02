import { useTranslation } from 'react-i18next';
import Form from '../../components/Form/Form';
import Button from '../../components/Button/Button';
import type { GameCardData } from '../../types/game';

export interface CheckoutFormProps {
  readonly games: GameCardData[];
  readonly handleSubmit: () => void;
}

export default function CheckoutForm({ games, handleSubmit }: CheckoutFormProps) {
  const { t } = useTranslation();

  const onSubmit: React.ComponentProps<'form'>['onSubmit'] = (event) => {
    event.preventDefault();
    handleSubmit();
  };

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
    <Form onSubmit={onSubmit}>
      <div className="cart__summary-rows">
        <div className="cart__summary-row">
          <span className="cart__summary-label">
            {t('cart.summaryGames')} ({games.length})
          </span>
          <span className="cart__summary-value">{formattedTotal}</span>
        </div>

        <div className="cart__summary-row cart__summary-row--total">
          <span className="cart__summary-label-total">{t('cart.summaryTotal')}</span>
          <span className="cart__summary-total-price">{formattedTotal}</span>
        </div>
      </div>

      <Button
        variant="primary"
        className="cart__summary-btn"
        icon="icon-shopping-bag"
        type="submit"
      >
        {t('cart.checkoutBtn')}
      </Button>

      <p className="cart__disclaimer">{t('cart.disclaimer')}</p>
    </Form>
  );
}
