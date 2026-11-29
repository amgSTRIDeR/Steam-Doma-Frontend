import { gql, type TypedDocumentNode } from '@apollo/client';
import type { GameDetail } from '../../types/game';

export interface GameDetailsData {
  game: GameDetail | null;
}

export interface GameDetailsVariables {
  id: string;
}

export const GAME_DETAILS_FIELDS = `
      id
      name
      shortDescription
      isFree
      priceMinor
      originalCurrency
      discountPercent
      headerImage
      releaseDate
      releaseDateText
      comingSoon
      developers
      publishers
      genres {
        name
      }
      categories {
        name
      }
      platforms {
        windows
        mac
        linux
      }
      screenshots {
        thumbnailUrl
        fullUrl
      }
      trailers {
        name
        thumbnailUrl
        mp4Url
        webmUrl
      }
      pcRequirements {
        minimum
        recommended
      }
      recommendationsTotal
      metacriticScore
      website
`;

export const GAME_DETAILS_QUERY: TypedDocumentNode<GameDetailsData, GameDetailsVariables> = gql`
  query GetGameDetails($id: ID!) {
    game(id: $id) {${GAME_DETAILS_FIELDS}    }
  }
`;
