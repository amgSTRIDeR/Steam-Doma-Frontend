import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import { useState, type ChangeEventHandler } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../../components/Button/Button';
import { FilterModal } from '../../components/FiltersModal/FilterModal';
import {
  createDefaultFilters,
  MAX_PRICE,
  MIN_PRICE,
} from '../../components/FiltersModal/filterTypes';
import type {
  CatalogFilters,
  FilterGroup,
  FilterOptions,
} from '../../components/FiltersModal/filterTypes';
import type { SelectOption } from '../../components/Select/Select';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import GameCard from '../../components/GameCard/GameCard';
import GameDetailsModal from '../../components/GameDetailsModal/GameDetailsModal';
import Tag from '../../components/Tag/Tag';
import { useCart } from '../../hooks/useCart';
import { CATALOG_GAMES_QUERY } from '../../queries/catalogGamesQuery';
import type { CatalogSortDirection, CatalogSortField } from '../../queries/catalogGamesQuery';
import CatalogToolbar from './CatalogToolBar';
import type { SortKey, CatalogToolbarState } from './CatalogToolBar';
import { CATALOG_FILTERS_QUERY } from '../../queries/catalogFiltersQuery';

import './_catalog.scss';

const PAGE_SIZE = 12;

const SORT_MAPPING: Record<
  SortKey,
  { sortBy: CatalogSortField; sortDirection: CatalogSortDirection }
> = {
  popular: { sortBy: 'RECOMMENDATIONS', sortDirection: 'DESC' },
  price_asc: { sortBy: 'PRICE', sortDirection: 'ASC' },
  price_desc: { sortBy: 'PRICE', sortDirection: 'DESC' },
  new: { sortBy: 'RELEASE_DATE', sortDirection: 'DESC' },
};

function createInitialToolbarState(genreId?: string | null): CatalogToolbarState {
  const filters = createDefaultFilters();
  if (genreId) filters.genres = [genreId];

  return {
    search: '',
    sort: 'popular',
    filters,
  };
}

export default function Catalog() {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialGenreId = searchParams.get('genre');
  const { data, loading, error } = useQuery(CATALOG_FILTERS_QUERY);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [toolbarState, setToolbarState] = useState(() => createInitialToolbarState(initialGenreId));
  const [appliedState, setAppliedState] = useState(() => createInitialToolbarState(initialGenreId));
  const { addItem, removeItem, hasItem } = useCart();

  const handleSearchChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setToolbarState((prev) => ({
      ...prev,
      search: event.target.value,
    }));
  };

  const handleSortChange = (sort: SortKey) => {
    setToolbarState((prev) => ({
      ...prev,
      sort,
    }));
  };

  const syncGenreQueryParam = (genres: string[]) => {
    const queryGenre = searchParams.get('genre');
    if (queryGenre && !genres.includes(queryGenre)) {
      setSearchParams(
        (current) => {
          const next = new URLSearchParams(current);
          next.delete('genre');
          return next;
        },
        { replace: true },
      );
    }
  };

  const handleFiltersApply = (filters: CatalogFilters) => {
    syncGenreQueryParam(filters.genres);
    setToolbarState((prev) => ({
      ...prev,
      filters,
    }));
    setAppliedState((prev) => ({ ...prev, filters }));
    setPage(1);
  };

  const handleApply = () => {
    setAppliedState(toolbarState);
    setPage(1);
  };

  const SORT_OPTIONS = [
    { value: 'popular', label: t('catalog.sortPopular') },
    { value: 'price_asc', label: t('catalog.sortPriceAsc') },
    { value: 'price_desc', label: t('catalog.sortPriceDesc') },
    { value: 'new', label: t('catalog.sortNew') },
  ] as const satisfies ReadonlyArray<SelectOption<SortKey>>;

  const options: FilterOptions | undefined = data
    ? {
        genres: data.catalogFilters.genres.map(({ id, name }) => ({ id, label: name })),
        categories: data.catalogFilters.categories.map(({ id, name }) => ({
          id: String(id),
          label: name,
        })),
        platforms: data.catalogFilters.platforms.map(({ id, name }) => ({ id, label: name })),
      }
    : undefined;

  const sort = SORT_MAPPING[appliedState.sort];
  const {
    data: gamesData,
    loading: gamesLoading,
    error: gamesError,
    refetch: refetchGames,
  } = useQuery(CATALOG_GAMES_QUERY, {
    variables: {
      page,
      pageSize: PAGE_SIZE,
      filters: {
        search: appliedState.search.trim(),
        genreIds: appliedState.filters.genres,
        categoryIds: appliedState.filters.categories.map(Number),
        platforms: appliedState.filters.platforms,
        minPriceMinor: Math.round(appliedState.filters.price.min * 100),
        maxPriceMinor: Math.round(appliedState.filters.price.max * 100),
        freeOnly: false,
        discountedOnly: false,
      },
      sortBy: sort.sortBy,
      sortDirection: sort.sortDirection,
    },
    notifyOnNetworkStatusChange: true,
  });

  const totalCount = gamesData?.games.totalCount ?? 0;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);
  const numberFormat = new Intl.NumberFormat(i18n.language);
  const activeTags: {
    key: string;
    label: string;
    remove: () => void;
  }[] = [];

  if (appliedState.search.trim()) {
    activeTags.push({
      key: 'search',
      label: appliedState.search.trim(),
      remove: () => {
        setToolbarState((prev) => ({ ...prev, search: '' }));
        setAppliedState((prev) => ({ ...prev, search: '' }));
        setPage(1);
      },
    });
  }

  (['categories', 'genres', 'platforms'] as const).forEach((group: FilterGroup) => {
    appliedState.filters[group].forEach((id) => {
      const label = options?.[group].find((option) => option.id === id)?.label ?? id;
      activeTags.push({
        key: `${group}-${id}`,
        label,
        remove: () => {
          if (group === 'genres') {
            syncGenreQueryParam(
              appliedState.filters.genres.filter((selectedId) => selectedId !== id),
            );
          }
          const filters = {
            ...appliedState.filters,
            [group]: appliedState.filters[group].filter((selectedId) => selectedId !== id),
          };
          setToolbarState((prev) => ({ ...prev, filters }));
          setAppliedState((prev) => ({ ...prev, filters }));
          setPage(1);
        },
      });
    });
  });

  if (
    appliedState.filters.price.min !== MIN_PRICE ||
    appliedState.filters.price.max !== MAX_PRICE
  ) {
    const { min, max } = appliedState.filters.price;
    activeTags.push({
      key: 'price',
      label: `$${min.toFixed(2)}–$${max.toFixed(2)}`,
      remove: () => {
        const filters = { ...appliedState.filters, price: createDefaultFilters().price };
        setToolbarState((prev) => ({ ...prev, filters }));
        setAppliedState((prev) => ({ ...prev, filters }));
        setPage(1);
      },
    });
  }

  return (
    <section className="catalog" aria-labelledby="catalog-title">
      <header className="catalog__header">
        <Breadcrumbs
          items={[
            { label: 'catalog.breadcrumbsLink1', to: '/home' },
            { label: 'catalog.breadcrumbsLink2' },
          ]}
        />
        <h1 className="catalog__title" id="catalog-title">
          {t('catalog.title')}
        </h1>
        <p className="catalog__description">{t('catalog.description')}</p>
      </header>

      <CatalogToolbar
        state={toolbarState}
        loading={loading}
        error={!!error}
        optionsAvailable={!!options}
        sortOptions={SORT_OPTIONS}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
        onFilterClick={() => setModalOpen(true)}
        onApplyClick={handleApply}
      />

      <div className="catalog__results-summary">
        <p className="catalog__count" role="status" aria-live="polite">
          {t('catalog.resultsCount', { count: numberFormat.format(totalCount) })}
        </p>
        {activeTags.length > 0 && (
          <div
            className="catalog__active-filters"
            role="group"
            aria-label={t('catalog.activeFilters')}
          >
            {activeTags.map(({ key, label, remove }) => (
              <Tag
                key={key}
                pressed
                aria-label={t('catalog.removeFilter', { filter: label })}
                onClick={remove}
              >
                {label} ×
              </Tag>
            ))}
          </div>
        )}
      </div>

      {gamesError ? (
        <div className="catalog__error" role="alert">
          <span>{t('catalog.gamesLoadError')}</span>
          <Button variant="secondary" size="sm" onClick={() => refetchGames()}>
            {t('catalog.retry')}
          </Button>
        </div>
      ) : gamesLoading ? (
        <>
          <p className="visually-hidden" role="status">
            {t('catalog.loadingGames')}
          </p>
          <ul className="catalog__games" aria-busy="true" aria-hidden="true">
            {Array.from({ length: PAGE_SIZE }, (_, index) => (
              <li key={index} className="catalog__placeholder">
                <div className="catalog__placeholder-media" />
                <div className="catalog__placeholder-body">
                  <span className="catalog__placeholder-line catalog__placeholder-title" />
                  <span className="catalog__placeholder-line catalog__placeholder-genres" />
                  <span className="catalog__placeholder-line catalog__placeholder-price" />
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : gamesData?.games.items.length ? (
        <ul className="catalog__games" aria-busy={gamesLoading}>
          {gamesData.games.items.map((game) => (
            <li key={game.id}>
              <GameCard
                game={game}
                onSelect={setSelectedGameId}
                onAddToCart={addItem}
                onRemoveFromCart={removeItem}
                inCart={hasItem(game.id)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="catalog__status" role="status">
          {t('catalog.noGames')}
        </p>
      )}

      {totalPages > 1 && (
        <nav className="catalog__pagination" aria-label={t('catalog.pagination')}>
          <Button
            variant="secondary"
            size="sm"
            icon="icon-chevron-left"
            iconOnly
            aria-label={t('catalog.previousPage')}
            disabled={page <= 1 || gamesLoading}
            onClick={() => setPage((current) => Math.max(1, current - 1))}
          />
          <span>
            {t('catalog.pageOf', {
              page: gamesData?.games.page ?? page,
              totalPages,
            })}
          </span>
          <Button
            variant="secondary"
            size="sm"
            icon="icon-chevron-right"
            iconOnly
            aria-label={t('catalog.nextPage')}
            disabled={page >= totalPages || gamesLoading}
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
          />
        </nav>
      )}

      {options && (
        <FilterModal
          open={modalOpen}
          options={options}
          value={toolbarState.filters}
          onApply={handleFiltersApply}
          onClose={() => setModalOpen(false)}
        />
      )}

      <GameDetailsModal
        gameId={selectedGameId}
        onClose={() => setSelectedGameId(null)}
        onAddToCart={addItem}
        isInCart={hasItem}
      />
    </section>
  );
}
