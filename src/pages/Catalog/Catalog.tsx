import { gql, type TypedDocumentNode } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import { useState, type ChangeEventHandler } from 'react';
import { FilterModal } from '../../components/FiltersModal/FilterModal';
import { createDefaultFilters } from '../../components/FiltersModal/filterTypes';
import type { CatalogFilters, FilterOptions } from '../../components/FiltersModal/filterTypes';
import type { SelectOption } from '../../components/Select/Select';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import CatalogToolbar from './CatalogToolBar';
import type { SortKey, CatalogToolbarState } from './CatalogToolBar';

import './_catalog.scss';

interface FilterItem {
  id: string;
  name: string;
}

interface CatalogFiltersData {
  catalogFilters: {
    genres: FilterItem[];
    categories: FilterItem[];
    platforms: FilterItem[];
  };
}

const CATALOG_FILTERS_QUERY: TypedDocumentNode<CatalogFiltersData> = gql`
  query GetCategories {
    catalogFilters {
      genres {
        id
        name
      }
      categories {
        id
        name
      }
      platforms {
        id
        name
      }
    }
  }
`;
/*
interface CatalogToolbarState {
  search: string;
  sort: SortKey;
  filters: CatalogFilters;
} */

export default function Catalog() {
  const { t } = useTranslation();
  const { data, loading, error } = useQuery(CATALOG_FILTERS_QUERY);
  const [modalOpen, setModalOpen] = useState(false);
  //const [filters, setFilters] = useState<CatalogFilters>(createDefaultFilters);

  const [toolbarState, setToolbarState] = useState<CatalogToolbarState>({
    search: '',
    sort: 'popular',
    filters: createDefaultFilters(),
  });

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

  const handleFiltersApply = (filters: CatalogFilters) => {
    setToolbarState((prev) => ({
      ...prev,
      filters,
    }));
  };

  const handleApply = () => {
    // TODO: Apply search, sorting and filters to the catalog query.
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
        categories: data.catalogFilters.categories.map(({ id, name }) => ({ id, label: name })),
        platforms: data.catalogFilters.platforms.map(({ id, name }) => ({ id, label: name })),
      }
    : undefined;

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
      {/* <div className="catalog__toolbar">
        <Button
          variant="secondary"
          size="lg"
          icon="icon-filter"
          className={[
            'catalog__filter-button',
            loading && 'catalog__filter-button--loading',
            error && 'catalog__filter-button--error',
          ]
            .filter(Boolean)
            .join(' ')}
          aria-label={loading ? t('catalog.loadingFilters') : t('catalog.filterButton')}
          aria-busy={loading}
          disabled={loading || !options}
          onClick={() => setModalOpen(true)}
        >
          {t('catalog.filterButton')}
        </Button>
        <Search
          value={searchValue}
          placeholder={t('catalog.searchPlaceholder')}
          name="catalog-search"
          labelText={t('catalog.searchLabelText')}
          onChangeHandler={handleSearchChange}
        />
        <Select
          id="sort"
          label={t('catalog.sortLabel')}
          className="select__input"
          options={SORT_OPTIONS}
          value={sort}
          onChange={setSort}
        />
        <Button className="catalog__toolbar-apply-btn">{t('catalog.applyBtn')}</Button>
      </div> */}
      {options && (
        <FilterModal
          open={modalOpen}
          options={options}
          value={toolbarState.filters}
          onApply={handleFiltersApply}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}
