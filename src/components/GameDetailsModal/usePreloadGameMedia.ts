import { useApolloClient } from '@apollo/client/react';
import { useCallback, useRef } from 'react';
import { getPrimaryGalleryImage } from './galleryMedia';
import { GAME_DETAILS_QUERY } from './gameDetailsQuery';
import { prefetchGameDetails } from './usePrefetchGameDetails';

export function usePreloadGameMedia() {
  const client = useApolloClient();
  const preloaded = useRef(new Set<string>());

  return useCallback(
    (gameId: string) => {
      if (preloaded.current.has(gameId)) return;
      preloaded.current.add(gameId);

      void prefetchGameDetails(client, [gameId]).then(() => {
        const game = client.readQuery({
          query: GAME_DETAILS_QUERY,
          variables: { id: gameId },
        })?.game;
        const url = game ? getPrimaryGalleryImage(game) : null;
        if (!url) {
          if (!game) preloaded.current.delete(gameId);
          return;
        }
        const image = new Image();
        image.decoding = 'async';
        image.src = url;
      });
    },
    [client],
  );
}
