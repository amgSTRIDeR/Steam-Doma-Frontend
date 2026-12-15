import { render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import i18n from '../../i18n/i18n';
import Settings from './Settings';

describe('Settings', () => {
  it('explains that the page is a demo', async () => {
    await i18n.changeLanguage('ru');

    render(
      <I18nextProvider i18n={i18n}>
        <Settings />
      </I18nextProvider>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Настройки' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Функционал настроек на текущем этапе не реализован.',
    );
  });
});
