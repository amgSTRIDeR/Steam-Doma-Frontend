import { ApolloClient, InMemoryCache } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import { MockLink } from '@apollo/client/testing';
import { renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { gameDetail } from '../../test/fixtures/games';
import { GAME_DETAILS_QUERY } from './gameDetailsQuery';
import { buildPrefetchQuery } from './usePrefetchGameDetails';
import { usePreloadGameMedia } from './usePreloadGameMedia';

const loaded: string[] = [];

class FakeImage {
  decoding = '';
  set src(value: string) {
    loaded.push(value);
  }
}

function setup(mocks: MockLink.MockedResponse[] = []) {
  const client = new ApolloClient({ cache: new InMemoryCache(), link: new MockLink(mocks) });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ApolloProvider client={client}>{children}</ApolloProvider>
  );
  const { result } = renderHook(() => usePreloadGameMedia(), { wrapper });
  return { client, preload: result.current };
}

beforeEach(() => {
  loaded.length = 0;
  vi.stubGlobal('Image', FakeImage);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('usePreloadGameMedia', () => {
  it('preloads the first gallery image of a cached game once', async () => {
    const { client, preload } = setup();
    client.writeQuery({
      query: GAME_DETAILS_QUERY,
      variables: { id: gameDetail.id },
      data: { game: gameDetail },
    });

    preload(gameDetail.id);
    preload(gameDetail.id);

    await waitFor(() => expect(loaded).toEqual(['https://example.com/r6/trailer.jpg']));
    client.stop();
  });

  it('fetches details for an uncached game before preloading', async () => {
    const { client, preload } = setup([
      {
        request: { query: buildPrefetchQuery(1), variables: { id0: gameDetail.id } },
        result: { data: { g0: { ...gameDetail, trailers: [] } } },
      },
    ]);

    preload(gameDetail.id);

    await waitFor(() => expect(loaded).toEqual(['https://example.com/r6/ss1.jpg']));
    client.stop();
  });
});
