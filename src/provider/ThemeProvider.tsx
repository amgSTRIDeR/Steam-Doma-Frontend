import { useState, useEffect, type ReactNode } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import type { Theme } from '../types/theme';

interface ThemeProviderProps {
  children: ReactNode;
}

export const THEME_STORAGE_KEY = 'steam-doma-theme-v1';

function readStoredTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    return storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : 'light';
  } catch (error) {
    console.error('[Theme] Unable to read the saved theme from localStorage.', error);
    return 'light';
  }
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error('[Theme] Unable to save the theme to localStorage.', error);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}
