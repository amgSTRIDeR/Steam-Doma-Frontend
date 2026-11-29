import { type ChangeEventHandler } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../components/Button/Button';
import Search from '../../components/Search/Search';
import Select, { type SelectOption } from '../../components/Select/Select';
import type { CatalogFilters } from '../../components/FiltersModal/filterTypes';

export type SortKey = 'popular' | 'price_asc' | 'price_desc' | 'new';

export interface CatalogToolbarState {
  search: string;
  sort: SortKey;
  filters: CatalogFilters;
}

interface CatalogToolbarProps {
  readonly state: CatalogToolbarState;
  readonly loading: boolean;
  readonly error: boolean;
  readonly optionsAvailable: boolean;
  readonly sortOptions: ReadonlyArray<SelectOption<SortKey>>;
  readonly onSearchChange: ChangeEventHandler<HTMLInputElement>;
  readonly onSortChange: (sort: SortKey) => void;
  readonly onFilterClick: () => void;
  readonly onApplyClick: () => void;
}

export interface CatalogToolbarState {
  search: string;
  sort: SortKey;
  filters: CatalogFilters;
}

export default function CatalogToolbar({
  state,
  loading,
  error,
  optionsAvailable,
  sortOptions,
  onSearchChange,
  onSortChange,
  onFilterClick,
  onApplyClick,
}: CatalogToolbarProps) {
  const { t } = useTranslation();

  return (
    <div className="catalog__toolbar">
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
        disabled={loading || !optionsAvailable}
        onClick={onFilterClick}
      >
        {t('catalog.filterButton')}
      </Button>
      <Search
        value={state.search}
        placeholder={t('catalog.searchPlaceholder')}
        name="catalog-search"
        labelText={t('catalog.searchLabelText')}
        onChangeHandler={onSearchChange}
      />
      <Select
        id="sort"
        label={t('catalog.sortLabel')}
        className="select__input"
        options={sortOptions}
        value={state.sort}
        onChange={onSortChange}
      />
      <Button className="catalog__toolbar-apply-btn" onClick={onApplyClick}>
        {t('catalog.applyBtn')}
      </Button>
    </div>
  );
}
