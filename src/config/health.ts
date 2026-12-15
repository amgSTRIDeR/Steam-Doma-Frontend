import { gql, type TypedDocumentNode } from '@apollo/client';
import { apolloClient } from './apollo';

export const BACKEND_WAKING_EVENT = 'backend:waking';
export const BACKEND_READY_EVENT = 'backend:ready';
export const BACKEND_WAKEUP_DELAY_MS = 300;
export type BackendWakeupState = 'idle' | 'waking' | 'ready';

type BackendWakeupListener = (state: BackendWakeupState) => void;

let backendWakeupState: BackendWakeupState = 'idle';
const backendWakeupListeners = new Set<BackendWakeupListener>();

const HEALTH_QUERY: TypedDocumentNode<{ ping: string }> = gql`
  query BackendHealth {
    ping
  }
`;

function dispatchWindowEvent(eventName: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(eventName));
  }
}

function setBackendWakeupState(state: BackendWakeupState): void {
  backendWakeupState = state;
  backendWakeupListeners.forEach((listener) => listener(state));
}

export function getBackendWakeupState(): BackendWakeupState {
  return backendWakeupState;
}

export function subscribeToBackendWakeup(listener: BackendWakeupListener): () => void {
  backendWakeupListeners.add(listener);
  return () => backendWakeupListeners.delete(listener);
}

export async function checkBackendHealth(client = apolloClient): Promise<void> {
  let wakeupTimer: number | undefined;
  setBackendWakeupState('idle');

  if (typeof window !== 'undefined') {
    wakeupTimer = window.setTimeout(() => {
      setBackendWakeupState('waking');
      dispatchWindowEvent(BACKEND_WAKING_EVENT);
    }, BACKEND_WAKEUP_DELAY_MS);
  }

  try {
    const { data } = await client.query({
      query: HEALTH_QUERY,
      fetchPolicy: 'network-only',
    });

    if (data?.ping !== 'pong') {
      console.error('[Backend] GraphQL health check returned an unexpected response');
      return;
    }

    console.info('[Backend] GraphQL health check succeeded');
  } catch (error) {
    console.error('[Backend] GraphQL health check failed:', error);
  } finally {
    if (wakeupTimer !== undefined) {
      window.clearTimeout(wakeupTimer);
    }
    setBackendWakeupState('ready');
    dispatchWindowEvent(BACKEND_READY_EVENT);
  }
}
