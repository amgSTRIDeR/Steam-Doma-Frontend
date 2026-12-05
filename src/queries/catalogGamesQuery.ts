import { gql, type TypedDocumentNode } from '@apollo/client';
import type { GameCardData } from '../types/game';

export type CatalogSortField = 'RECOMMENDATIONS' | 'PRICE' | 'RELEASE_DATE';
export type CatalogSortDirection = 'ASC' | 'DESC';

export interface CatalogGamesFilters {
  search: string;
  genreIds: string[];
  categoryIds: number[];
  platforms: string[];
  minPriceMinor: number;
  maxPriceMinor: number;
  freeOnly: boolean;
  discountedOnly: boolean;
}

export interface CatalogGamesVariables {
  page: number;
  pageSize: number;
  filters: CatalogGamesFilters;
  sortBy: CatalogSortField;
  sortDirection: CatalogSortDirection;
}

export interface CatalogGamesData {
  games: {
    items: GameCardData[];
    totalCount: number;
    page: number;
    pageSize: number;
  };
}

export const CATALOG_GAMES_QUERY: TypedDocumentNode<CatalogGamesData, CatalogGamesVariables> = gql`
  query GetCatalogGames(
    $page: Int!
    $pageSize: Int!
    $filters: GameFiltersInput!
    $sortBy: GameSortField!
    $sortDirection: GameSortOrder!
  ) {
    games(
      page: $page
      pageSize: $pageSize
      filters: $filters
      sortBy: $sortBy
      sortDirection: $sortDirection
    ) {
      items {
        id
        name
        headerImage
        isFree
        priceMinor
        originalCurrency
        discountPercent
        genres {
          name
        }
      }
      totalCount
      page
      pageSize
    }
  }
`;
