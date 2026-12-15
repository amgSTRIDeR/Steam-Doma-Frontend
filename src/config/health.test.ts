import { afterEach, describe, expect, it, vi } from 'vitest';
import { GRAPHQL_URL } from './api';
import { createApolloClient } from './apollo';
import { checkBackendHealth, getBackendWakeupState, subscribeToBackendWakeup } from './health';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('checkBackendHealth', () => {
  it('uses the Apollo GraphQL endpoint and ping query', async () => {
    const fetchImplementation = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { ping: 'pong' } }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const client = createApolloClient(fetchImplementation);

    await checkBackendHealth(client);

    expect(fetchImplementation).toHaveBeenCalledWith(
      GRAPHQL_URL,
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('ping'),
      }),
    );
    expect(fetchImplementation).toHaveBeenCalledTimes(1);
    client.stop();
  });

  it('logs an unexpected ping response', async () => {
    const fetchImplementation = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { ping: 'nope' } }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const client = createApolloClient(fetchImplementation);
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    await checkBackendHealth(client);

    expect(consoleError).toHaveBeenCalledWith(
      '[Backend] GraphQL health check returned an unexpected response',
    );
    client.stop();
  });

  it('logs GraphQL request errors', async () => {
    const error = new TypeError('Network unavailable');
    const fetchImplementation = vi.fn().mockRejectedValue(error);
    const client = createApolloClient(fetchImplementation);
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    await checkBackendHealth(client);

    expect(consoleError).toHaveBeenCalledWith('[Backend] GraphQL health check failed:', error);
    client.stop();
  });

  it('shows a wake-up notice only while the health request is slow', async () => {
    vi.useFakeTimers();
    let resolveFetch: (response: Response) => void = () => {};
    const fetchImplementation = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );
    const client = createApolloClient(fetchImplementation);
    const wakingListener = vi.fn();
    const readyListener = vi.fn();
    const stateListener = vi.fn();
    window.addEventListener('backend:waking', wakingListener);
    window.addEventListener('backend:ready', readyListener);
    const unsubscribe = subscribeToBackendWakeup(stateListener);

    const healthPromise = checkBackendHealth(client);

    await vi.advanceTimersByTimeAsync(299);
    expect(wakingListener).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    expect(wakingListener).toHaveBeenCalledTimes(1);
    expect(getBackendWakeupState()).toBe('waking');

    resolveFetch(
      new Response(JSON.stringify({ data: { ping: 'pong' } }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    await healthPromise;

    expect(readyListener).toHaveBeenCalledTimes(1);
    expect(getBackendWakeupState()).toBe('ready');
    expect(stateListener).toHaveBeenNthCalledWith(1, 'idle');
    expect(stateListener).toHaveBeenNthCalledWith(2, 'waking');
    expect(stateListener).toHaveBeenNthCalledWith(3, 'ready');
    unsubscribe();
    window.removeEventListener('backend:waking', wakingListener);
    window.removeEventListener('backend:ready', readyListener);
    client.stop();
  });
});
