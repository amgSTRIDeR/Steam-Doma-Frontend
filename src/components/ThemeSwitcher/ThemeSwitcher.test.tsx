import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ThemeSwitcher from './ThemeSwitcher';
import { ThemeProvider } from '../../provider/ThemeProvider';

function renderThemeSwitcher() {
  return render(
    <ThemeProvider>
      <ThemeSwitcher />
    </ThemeProvider>,
  );
}

describe('ThemeProvider', () => {
  it('should render a switch with the correct accessible name', () => {
    renderThemeSwitcher();

    const toggle = screen.getByRole('switch', { name: 'Switch theme to dark' });

    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('should switch to dark theme when clicked', async () => {
    const user = userEvent.setup();
    renderThemeSwitcher();
    const toggle = screen.getByRole('switch', { name: 'Switch theme to dark' });

    await user.click(toggle);

    expect(toggle).toHaveAccessibleName('Switch theme to light');
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(toggle).toHaveClass('theme__switch_dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });

  it('restores the saved theme from localStorage', () => {
    window.localStorage.setItem('steam-doma-theme-v1', 'dark');

    renderThemeSwitcher();

    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
