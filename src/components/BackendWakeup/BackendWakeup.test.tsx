import { act, fireEvent, render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BACKEND_READY_EVENT, BACKEND_WAKING_EVENT } from '../../config/health';
import i18n from '../../i18n/i18n';
import BackendWakeup from './BackendWakeup';

describe('BackendWakeup', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  function renderWakeup(pathname = '/home') {
    return render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter initialEntries={[pathname]}>
          <BackendWakeup />
        </MemoryRouter>
      </I18nextProvider>,
    );
  }

  it('shows a non-modal notice for at least three seconds', () => {
    vi.useFakeTimers();
    renderWakeup();

    fireEvent(window, new Event(BACKEND_WAKING_EVENT));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Наш сервер отдыхает, когда им никто не пользуется.',
    );

    fireEvent(window, new Event(BACKEND_READY_EVENT));

    expect(screen.getByRole('status')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(2999));
    expect(screen.getByRole('status')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('does not show the notice on the About page', () => {
    renderWakeup('/');

    fireEvent(window, new Event(BACKEND_WAKING_EVENT));

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
