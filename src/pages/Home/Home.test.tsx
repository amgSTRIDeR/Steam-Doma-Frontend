import type { MockLink } from '@apollo/client/testing';
import { MockedProvider } from '@apollo/client/testing/react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import { GAME_DETAILS_QUERY } from '../../components/GameDetailsModal/gameDetailsQuery';
import { CATALOG_FILTERS_QUERY } from '../../queries/catalogFiltersQuery';
import { HOME_PAGE_GAMES_QUERY } from '../../queries/homeGamesQuery';
import { CartProvider } from '../../provider/CartProvider';
import { mockDialog } from '../../test/dialog';
import { gameDetail } from '../../test/fixtures/games';
import type { GameCardData } from '../../types/game';
import Home from './Home';

const makeGame = (index: number): GameCardData => ({
  id: `game-${index}`,
  name: `Game ${index}`,
  headerImage: `https://example.com/${index}.jpg`,
  genres: [{ name: 'Action' }],
  isFree: false,
  priceMinor: 1999,
  originalCurrency: 'USD',
  discountPercent: null,
});

const allGames = Array.from({ length: 100 }, (_, index) => makeGame(index));
allGames[0] = { ...allGames[0], id: gameDetail.id, name: gameDetail.name };

const gamesMock: MockLink.MockedResponse = {
  request: { query: HOME_PAGE_GAMES_QUERY },
  result: {
    data: { games: { items: allGames } },
  },
};

const filtersMock: MockLink.MockedResponse = {
  request: { query: CATALOG_FILTERS_QUERY },
  result: {
    data: {
      catalogFilters: {
        genres: [
          { id: '1', name: 'Action' },
          { id: '3', name: 'RPG' },
        ],
        categories: [],
        platforms: [],
      },
    },
  },
};

const detailsMock: MockLink.MockedResponse = {
  request: { query: GAME_DETAILS_QUERY, variables: { id: gameDetail.id } },
  result: { data: { game: gameDetail } },
  maxUsageCount: 2,
};

let restoreDialog: () => void;

beforeEach(async () => {
  await i18n.changeLanguage('ru');
  restoreDialog = mockDialog();
});

afterEach(() => {
  restoreDialog();
  vi.restoreAllMocks();
});

function renderHome(mocks: MockLink.MockedResponse[]) {
  return render(
    <MockedProvider mocks={mocks}>
      <CartProvider>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </CartProvider>
    </MockedProvider>,
  );
}

describe('Home', () => {
  it('shows one random popular game in the hero, genres and ten more in the slider', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    renderHome([gamesMock, filtersMock, detailsMock]);

    expect(screen.getByRole('heading', { level: 1, name: 'Магазин игр' })).toBeInTheDocument();

    const hero = await screen.findByRole('region', { name: gameDetail.name });
    expect(within(hero).getByText('$19.99')).toBeInTheDocument();
    expect(await within(hero).findByText('Action · Single-player')).toBeInTheDocument();
    expect(hero.querySelector('img')).toHaveAttribute('src', gameDetail.screenshots[0].fullUrl);

    const genres = screen.getByRole('region', { name: 'Быстрый выбор жанра' });
    expect(within(genres).getByRole('link', { name: 'RPG' })).toHaveAttribute(
      'href',
      '/catalog?genre=3',
    );

    const slider = screen.getByRole('region', { name: 'Рекомендуем сегодня' });
    const cards = within(slider).getAllByRole('article');
    expect(cards).toHaveLength(10);
    expect(within(slider).getByRole('button', { name: 'Game 1' })).toBeInTheDocument();
    expect(within(slider).queryByRole('button', { name: gameDetail.name })).not.toBeInTheDocument();
    expect(within(slider).getByRole('link', { name: 'Весь каталог' })).toHaveAttribute(
      'href',
      '/catalog',
    );
  });

  it('opens game details from the hero and adds the game to the cart', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    renderHome([gamesMock, filtersMock, detailsMock]);

    fireEvent.click(await screen.findByRole('button', { name: 'Смотреть игру' }));
    const dialog = await screen.findByRole('dialog', { name: gameDetail.name });
    expect(within(dialog).getByText('Ubisoft Montreal')).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: 'В корзину' }));
    expect(within(dialog).getByRole('button', { name: 'В корзине' })).toBeDisabled();
  });

  it('hides genre chips that wrap past the visible rows', async () => {
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(40);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(32);
    vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.previousElementSibling ? 44 : 4;
    });
    renderHome([gamesMock, filtersMock, detailsMock]);

    const genres = await screen.findByRole('region', { name: 'Быстрый выбор жанра' });
    await within(genres).findAllByRole('link');
    const items = genres.querySelectorAll('li');
    expect(items).toHaveLength(2);
    expect(items[0]).not.toHaveAttribute('inert');
    expect(items[1]).toHaveAttribute('inert');
    expect(within(genres).getAllByRole('link')).toHaveLength(1);
  });

  it('picks 11 distinct games from the 100 loaded', async () => {
    renderHome([gamesMock, filtersMock, detailsMock]);

    const slider = await screen.findByRole('region', { name: 'Рекомендуем сегодня' });
    const hero = await screen.findByRole('heading', { level: 2, name: /Game|Rainbow/ });
    const names = [
      hero.textContent,
      ...within(slider)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ];
    expect(names).toHaveLength(11);
    expect(new Set(names).size).toBe(11);
  });

  it('shows an error with retry when games fail to load', async () => {
    renderHome([
      { request: { query: HOME_PAGE_GAMES_QUERY }, error: new Error('Network down') },
      gamesMock,
      filtersMock,
      detailsMock,
    ]);

    expect(await screen.findByRole('alert')).toHaveTextContent('Не удалось загрузить игры.');
    expect(screen.queryByRole('region', { name: 'Рекомендуем сегодня' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }));
    expect(await screen.findByRole('region', { name: 'Рекомендуем сегодня' })).toBeInTheDocument();
  });
});
