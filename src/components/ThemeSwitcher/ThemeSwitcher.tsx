import { useTheme } from '../../hooks/useTheme';
import sunIcon from '../../assets/images/theme-sun.png';
import moonIcon from '../../assets/images/theme-moon.png';

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="theme">
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        className={`theme__switch${isDark ? ' theme__switch_dark' : ''}`}
        onClick={toggleTheme}
        aria-label={`Switch theme to ${isDark ? 'light' : 'dark'}`}
      >
        <span className="theme__thumb">
          <img src={sunIcon} alt="" className="theme__img theme__img_sun" />
          <img src={moonIcon} alt="" className="theme__img theme__img_moon" />
        </span>
      </button>
    </div>
  );
}
