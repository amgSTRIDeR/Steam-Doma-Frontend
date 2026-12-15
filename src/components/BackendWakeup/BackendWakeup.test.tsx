import { fireEvent, render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { BACKEND_READY_EVENT, BACKEND_WAKING_EVENT } from '../../config/health';
import i18n from '../../i18n/i18n';
import { mockDialog } from '../../test/dialog';
import BackendWakeup from './BackendWakeup';

let restoreDialog: () => void;

describe('BackendWakeup', () => {
  beforeEach(() => {
    restoreDialog = mockDialog();
  });

  afterEach(() => {
    restoreDialog();
  });

  it('shows the wake-up notice until the backend is ready', () => {
    render(
      <I18nextProvider i18n={i18n}>
        <BackendWakeup />
      </I18nextProvider>,
    );

    fireEvent(window, new Event(BACKEND_WAKING_EVENT));

    expect(screen.getByRole('dialog', { name: 'Запускаем Steam Дома' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Каталог загрузится автоматически.');

    fireEvent(window, new Event(BACKEND_READY_EVENT));

    expect(screen.queryByRole('dialog', { name: 'Запускаем Steam Дома' })).not.toBeInTheDocument();
  });
});
