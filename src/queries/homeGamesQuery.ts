import { gql, type TypedDocumentNode } from '@apollo/client';
import type { GameCardData } from '../types/game';

export const HOME_POPULAR_GAMES_COUNT = 100;

export interface HomePageGamesData {
  games: {
    items: GameCardData[];
  };
}

export const HOME_PAGE_GAMES_QUERY: TypedDocumentNode<HomePageGamesData> = gql`
  query GetHomePageGames {
    games(page: 1, pageSize: ${HOME_POPULAR_GAMES_COUNT}, sortBy: RECOMMENDATIONS, sortDirection: DESC) {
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
    }
  }
`;
