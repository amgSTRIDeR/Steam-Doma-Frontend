import i18n from '../../i18n/i18n';
import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LanguageSwitcher from './LanguageSwitcher';

describe('LanguageSwitcher', () => {
  afterEach(async () => {
    await i18n.changeLanguage('ru');
  });

  it('should render a button that switches to the other language', () => {
    render(<LanguageSwitcher />);

    expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('should toggle between RU and EN on click', async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher />);

    expect(screen.getByRole('button')).toHaveTextContent('ru');

    await user.click(screen.getByRole('button', { name: 'English' }));
    expect(i18n.resolvedLanguage).toBe('en');
    expect(screen.getByRole('button')).toHaveTextContent('en');

    await user.click(screen.getByRole('button', { name: 'Русский' }));
    expect(i18n.resolvedLanguage).toBe('ru');
    expect(screen.getByRole('button')).toHaveTextContent('ru');
  });

  it('saves the selected language to localStorage', async () => {
    const user = userEvent.setup();
    render(<LanguageSwitcher />);

    await user.click(screen.getByRole('button', { name: 'English' }));

    expect(window.localStorage.getItem('steam-doma-language-v1')).toBe('en');
  });
});
