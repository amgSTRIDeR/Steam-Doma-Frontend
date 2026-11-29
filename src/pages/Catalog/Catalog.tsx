import { gql, type TypedDocumentNode } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import Button from '../../components/Button/Button';
import { FilterModal } from '../../components/FiltersModal/FilterModal';
import { createDefaultFilters } from '../../components/FiltersModal/filterTypes';
import type { CatalogFilters, FilterOptions } from '../../components/FiltersModal/filterTypes';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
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

export default function Catalog() {
  const { t } = useTranslation();
  const { data, loading, error } = useQuery(CATALOG_FILTERS_QUERY);
  const [modalOpen, setModalOpen] = useState(false);
  const [filters, setFilters] = useState<CatalogFilters>(createDefaultFilters);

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
          disabled={loading || !options}
          onClick={() => setModalOpen(true)}
        >
          {t('catalog.filterButton')}
        </Button>
      </div>
      {options && (
        <FilterModal
          open={modalOpen}
          options={options}
          value={filters}
          onApply={setFilters}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}
