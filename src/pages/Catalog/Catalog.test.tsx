import { MockedProvider } from '@apollo/client/testing/react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import { CartProvider } from '../../provider/CartProvider';
import { CATALOG_FILTERS_QUERY } from '../../queries/catalogFiltersQuery';
import { CATALOG_GAMES_QUERY } from '../../queries/catalogGamesQuery';
import type { CatalogGamesVariables } from '../../queries/catalogGamesQuery';
import Catalog from './Catalog';

const initialGamesVariables: CatalogGamesVariables = {
  page: 1,
  pageSize: 12,
  filters: {
    search: '',
    genreIds: [],
    categoryIds: [],
    platforms: [],
    minPriceMinor: 0,
    maxPriceMinor: 100000,
    freeOnly: false,
    discountedOnly: false,
  },
  sortBy: 'RECOMMENDATIONS',
  sortDirection: 'DESC',
};

const secondPageVariables: CatalogGamesVariables = {
  ...initialGamesVariables,
  page: 2,
};

const genreFilteredVariables: CatalogGamesVariables = {
  ...initialGamesVariables,
  filters: {
    ...initialGamesVariables.filters,
    genreIds: ['genre-1'],
  },
};

const mocks = [
  {
    request: { query: CATALOG_FILTERS_QUERY },
    result: {
      data: {
        catalogFilters: {
          genres: [{ id: 'genre-1', name: 'RPG' }],
          categories: [{ id: 12, name: 'Single-player' }],
          platforms: [{ id: 'platform-1', name: 'Windows' }],
        },
      },
    },
  },
  {
    request: { query: CATALOG_GAMES_QUERY, variables: initialGamesVariables },
    result: {
      data: {
        games: {
          items: [
            {
              id: 'game-1',
              name: 'First Page Game',
              headerImage: null,
              isFree: false,
              priceMinor: 1999,
              originalCurrency: 'USD',
              discountPercent: 0,
              genres: [{ name: 'RPG' }],
            },
          ],
          totalCount: 13,
          page: 1,
          pageSize: 12,
        },
      },
    },
  },
];

const secondPageMock = {
  request: { query: CATALOG_GAMES_QUERY, variables: secondPageVariables },
  result: {
    data: {
      games: {
        items: [
          {
            id: 'game-2',
            name: 'Second Page Game',
            headerImage: null,
            isFree: false,
            priceMinor: 2999,
            originalCurrency: 'USD',
            discountPercent: 0,
            genres: [{ name: 'Adventure' }],
          },
        ],
        totalCount: 13,
        page: 2,
        pageSize: 12,
      },
    },
  },
};

const genreFilteredMock = {
  request: { query: CATALOG_GAMES_QUERY, variables: genreFilteredVariables },
  result: {
    data: {
      games: {
        items: [
          {
            id: 'rpg-game',
            name: 'Filtered RPG',
            headerImage: null,
            isFree: false,
            priceMinor: 2499,
            originalCurrency: 'USD',
            discountPercent: 0,
            genres: [{ name: 'RPG' }],
          },
        ],
        totalCount: 4,
        page: 1,
        pageSize: 12,
      },
    },
  },
};

const failedMocks = [
  {
    request: { query: CATALOG_FILTERS_QUERY },
    error: new Error('Catalog filters unavailable'),
  },
  mocks[1],
];

const originalShowModal = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal');
const originalClose = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close');
const originalScrollTo = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollTo');

afterEach(async () => {
  if (originalShowModal) {
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShowModal);
  } else {
    delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).showModal;
  }
  if (originalClose) {
    Object.defineProperty(HTMLDialogElement.prototype, 'close', originalClose);
  } else {
    delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).close;
  }
  if (originalScrollTo) {
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', originalScrollTo);
  } else {
    delete (HTMLElement.prototype as Partial<HTMLElement>).scrollTo;
  }
  vi.restoreAllMocks();
  await i18n.changeLanguage('ru');
});

describe('Catalog', () => {
  it('loads filter options on entry and opens the filter modal', async () => {
    await i18n.changeLanguage('ru');
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value() {
        this.setAttribute('open', '');
      },
    });
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true,
      value() {
        this.removeAttribute('open');
      },
    });
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
      configurable: true,
      value() {},
    });

    render(
      <MockedProvider mocks={mocks}>
        <MemoryRouter>
          <CartProvider>
            <Catalog />
          </CartProvider>
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(screen.getByRole('button', { name: 'Загружаем фильтры…' })).toBeDisabled();
    const filterButton = await screen.findByRole('button', { name: 'Фильтры' });
    expect(filterButton).toBeEnabled();
    fireEvent.click(filterButton);

    const dialog = screen.getByRole('dialog', { name: 'Фильтры' });
    expect(within(dialog).getByRole('button', { name: 'RPG' })).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'Single-player' })).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'Windows' })).toBeInTheDocument();

    await i18n.changeLanguage('en');
    const translatedDialog = screen.getByRole('dialog', { name: 'Filters' });
    expect(
      within(translatedDialog).getByRole('heading', { name: 'Categories' }),
    ).toBeInTheDocument();
    expect(
      within(translatedDialog).getByRole('searchbox', { name: 'Find a category' }),
    ).toBeInTheDocument();
    expect(within(translatedDialog).getByRole('button', { name: 'Apply' })).toBeInTheDocument();
    await i18n.changeLanguage('ru');
  });

  it('keeps filters disabled without an error message after the query fails', async () => {
    render(
      <MockedProvider mocks={failedMocks}>
        <MemoryRouter>
          <CartProvider>
            <Catalog />
          </CartProvider>
        </MemoryRouter>
      </MockedProvider>,
    );

    const filterButton = await screen.findByRole('button', { name: 'Фильтры' });
    expect(filterButton).toBeDisabled();
    expect(filterButton).not.toHaveClass('catalog__filter-button--loading');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('renders games and the server result count with pagination', async () => {
    await i18n.changeLanguage('en');
    render(
      <MockedProvider mocks={[...mocks, secondPageMock]}>
        <MemoryRouter>
          <CartProvider>
            <Catalog />
          </CartProvider>
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(await screen.findByText('First Page Game')).toBeInTheDocument();
    expect(screen.getByText('Games found: 13')).toBeInTheDocument();
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(await screen.findByText('Second Page Game')).toBeInTheDocument();
    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument();
    await i18n.changeLanguage('ru');
  });

  it('applies a genre from the URL and removes its active filter tag', async () => {
    await i18n.changeLanguage('en');
    render(
      <MockedProvider mocks={[mocks[0], genreFilteredMock, mocks[1]]}>
        <MemoryRouter initialEntries={['/catalog?genre=genre-1']}>
          <CartProvider>
            <Catalog />
          </CartProvider>
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(await screen.findByText('Filtered RPG')).toBeInTheDocument();
    expect(screen.getByText('Games found: 4')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Remove filter: RPG' }));
    expect(await screen.findByText('First Page Game')).toBeInTheDocument();
    await i18n.changeLanguage('ru');
  });
});
