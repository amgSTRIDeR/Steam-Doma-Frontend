import { gql, type ApolloClient } from '@apollo/client';
import { useApolloClient } from '@apollo/client/react';
import { useEffect } from 'react';
import { SILENT_CONTEXT } from '../../config/apollo';
import { GAME_DETAILS_FIELDS, GAME_DETAILS_QUERY } from './gameDetailsQuery';

export function buildPrefetchQuery(count: number) {
  const indexes = Array.from({ length: count }, (_, index) => index);
  return gql`
    query PrefetchGameDetails(${indexes.map((i) => `$id${i}: ID!`).join(', ')}) {
      ${indexes.map((i) => `g${i}: game(id: $id${i}) {${GAME_DETAILS_FIELDS}}`).join('\n')}
    }
  `;
}

function isCached(client: ApolloClient, id: string) {
  return client.readQuery({ query: GAME_DETAILS_QUERY, variables: { id } })?.game != null;
}

export function prefetchGameDetails(client: ApolloClient, ids: readonly string[]) {
  const missing = [...new Set(ids)].filter((id) => !isCached(client, id));
  if (missing.length === 0) return Promise.resolve();

  return client
    .query({
      query: buildPrefetchQuery(missing.length),
      variables: Object.fromEntries(missing.map((id, index) => [`id${index}`, id])),
      fetchPolicy: 'network-only',
      errorPolicy: 'all',
      context: SILENT_CONTEXT,
    })
    .then(
      () => undefined,
      () => undefined,
    );
}

export function usePrefetchGameDetails(ids: readonly string[]) {
  const client = useApolloClient();
  const key = ids.join(',');

  useEffect(() => {
    if (!key) return;
    const run = () => void prefetchGameDetails(client, key.split(','));

    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(run, { timeout: 2000 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = window.setTimeout(run, 300);
    return () => window.clearTimeout(handle);
  }, [client, key]);
}
