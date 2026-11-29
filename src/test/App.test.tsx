import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import i18n from '../i18n/i18n';

describe('App', () => {
  it('renders without errors', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  });

  it('renders the components showcase in development', async () => {
    await i18n.changeLanguage('en');

    render(
      <MemoryRouter initialEntries={['/components']}>
        <App />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { level: 1 }, { timeout: 5000 })).toHaveTextContent(
      'Steam At Home · UI Components',
    );
  });
});
