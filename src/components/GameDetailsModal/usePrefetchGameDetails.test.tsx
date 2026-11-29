import { ApolloClient, InMemoryCache } from '@apollo/client';
import { useApolloClient } from '@apollo/client/react';
import { MockedProvider } from '@apollo/client/testing/react';
import { MockLink } from '@apollo/client/testing';
import { render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { gameDetail } from '../../test/fixtures/games';
import { GAME_DETAILS_QUERY } from './gameDetailsQuery';
import {
  buildPrefetchQuery,
  prefetchGameDetails,
  usePrefetchGameDetails,
} from './usePrefetchGameDetails';

const secondGame = { ...gameDetail, id: 'second', name: 'Second game' };

function Probe({ ids, onClient }: { ids: string[]; onClient: (client: ApolloClient) => void }) {
  onClient(useApolloClient());
  usePrefetchGameDetails(ids);
  return null;
}

function renderProbe(mocks: MockLink.MockedResponse[], ids: string[]) {
  let client!: ApolloClient;
  render(
    <MockedProvider mocks={mocks}>
      <Probe ids={ids} onClient={(value) => (client = value)} />
    </MockedProvider>,
  );
  return () => client;
}

const readGame = (client: ApolloClient, id: string) =>
  client.readQuery({ query: GAME_DETAILS_QUERY, variables: { id } })?.game ?? null;

describe('usePrefetchGameDetails', () => {
  it('loads all games in one request and fills the details query cache', async () => {
    const getClient = renderProbe(
      [
        {
          request: {
            query: buildPrefetchQuery(2),
            variables: { id0: gameDetail.id, id1: secondGame.id },
          },
          result: { data: { g0: gameDetail, g1: secondGame } },
        },
      ],
      [gameDetail.id, secondGame.id],
    );

    await waitFor(() => expect(readGame(getClient(), secondGame.id)?.name).toBe('Second game'));
    expect(readGame(getClient(), gameDetail.id)?.developers).toEqual(['Ubisoft Montreal']);
  });

  it('requests only games that are not cached yet', async () => {
    const client = new ApolloClient({
      cache: new InMemoryCache(),
      link: new MockLink([
        {
          request: { query: buildPrefetchQuery(1), variables: { id0: secondGame.id } },
          result: { data: { g0: secondGame } },
        },
      ]),
    });
    client.writeQuery({
      query: GAME_DETAILS_QUERY,
      variables: { id: gameDetail.id },
      data: { game: gameDetail },
    });

    await prefetchGameDetails(client, [gameDetail.id, secondGame.id]);
    expect(readGame(client, secondGame.id)?.name).toBe('Second game');

    await prefetchGameDetails(client, [gameDetail.id, secondGame.id]);
    client.stop();
  });
});
