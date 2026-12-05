import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Container from '../../components/Container/Container';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Button from '../../components/Button/Button';
import GameCard from '../../components/GameCard/GameCard';
import CartSummary from './CartSummary';
import { useCart } from '../../hooks/useCart';

export default function Cart() {
  const { t } = useTranslation();
  const { items: games, removeItem } = useCart();

  return (
    <div className="cart">
      <Container>
        <header className="cart__header">
          <Breadcrumbs
            items={[
              { label: 'cart.breadcrumbsLink1', to: '/catalog' },
              { label: 'cart.breadcrumbsLink2' },
            ]}
          />
          <h1 className="cart__title">{t('cart.title')}</h1>
          <p className="cart__subtitle">{t('cart.subtitle', { count: games.length })}</p>
        </header>
        {games.length ? (
          <div className="cart__content">
            <ul className="cart__list">
              {games.map((game) => (
                <li key={game.id} className="cart__list-item">
                  <GameCard
                    game={game}
                    className="game-card game-card--horizontal"
                    actions={
                      <Button
                        variant="secondary"
                        className="cart__item-remove-btn"
                        onClick={() => removeItem(game.id)}
                      >
                        {t('cart.remove')}
                      </Button>
                    }
                  />
                </li>
              ))}
            </ul>
            <CartSummary games={games} />
          </div>
        ) : (
          <div className="cart__empty">
            <h2>{t('cart.emptyTitle')}</h2>
            <p>{t('cart.emptyText')}</p>
            <Link to="/catalog" className="cart__continue-btn">
              {t('cart.continueShopping')}
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}
