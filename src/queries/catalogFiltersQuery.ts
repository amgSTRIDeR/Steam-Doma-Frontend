import { gql, type TypedDocumentNode } from '@apollo/client';

export interface CatalogFilterItem {
  id: string;
  name: string;
}

export interface CatalogCategoryFilterItem {
  id: number;
  name: string;
}

export interface CatalogFiltersData {
  catalogFilters: {
    genres: CatalogFilterItem[];
    categories: CatalogCategoryFilterItem[];
    platforms: CatalogFilterItem[];
  };
}

export const CATALOG_FILTERS_QUERY: TypedDocumentNode<CatalogFiltersData> = gql`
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
