import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Container from '../../components/Container/Container';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Button from '../../components/Button/Button';
import GameCard from '../../components/GameCard/GameCard';
import CartSummary from './CartSummary';
import type { GameCardData } from '../../types/game';

const INITIAL_GAMES: GameCardData[] = [
  {
    id: '6b06491cc1cc20b89f7ae992',
    name: '.hack//G.U. Last Recode',
    isFree: false,
    priceMinor: 4999,
    originalCurrency: 'USD',
    discountPercent: 0,
    headerImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/525480/header.jpg?t=1701322437',
    genres: [
      {
        name: 'RPG',
      },
    ],
  },
  {
    id: '6b064916c1cc20b89f7ae2ac',
    name: '//signal.',
    isFree: false,
    priceMinor: 670,
    originalCurrency: 'USD',
    discountPercent: 0,
    headerImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3632010/f642830426b84f5a5342bf7552652e734ebfc7c0/header.jpg?t=1747606378',
    genres: [
      {
        name: 'Adventure',
      },
      {
        name: 'Casual',
      },
      {
        name: 'Indie',
      },
    ],
  },
];

export default function Cart() {
  const { t } = useTranslation();
  const [games, setGames] = useState<GameCardData[]>(INITIAL_GAMES);

  const handleRemoveGame = (id: string) => {
    setGames((prevGames) => prevGames.filter((game) => game.id !== id));
  };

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
          <p className="cart__subtitle">{`${games.length} ${t('cart.subtitle')}`}</p>
        </header>
        <div className="cart__content">
          <ul className="cart__list">
            {games.map((game) => {
              return (
                <li key={game.id} className="cart__list-item">
                  <GameCard
                    game={game}
                    className="game-card game-card--horizontal"
                    actions={
                      <Button
                        variant="secondary"
                        className="cart__item-remove-btn"
                        onClick={() => handleRemoveGame(game.id)}
                      >
                        {t('cart.remove')}
                      </Button>
                    }
                  />
                </li>
              );
            })}
          </ul>

          <CartSummary games={INITIAL_GAMES} />
        </div>
      </Container>
    </div>
  );
}
