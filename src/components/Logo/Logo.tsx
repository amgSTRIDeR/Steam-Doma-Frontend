import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import logoLight from '../../assets/images/logo-light.png';
import logoDark from '../../assets/images/logo-dark.png';

export default function Logo() {
  const { theme } = useTheme();

  return (
    <Link to="/" className="logo">
      <img
        src={theme === 'dark' ? logoDark : logoLight}
        alt="SteamDoma"
        className="logo__image"
        width={180}
        height={60}
      />
    </Link>
  );
}
