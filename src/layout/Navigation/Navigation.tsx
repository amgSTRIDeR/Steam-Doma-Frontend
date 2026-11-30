import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Logo from '../../components/Logo/Logo';
import Container from '../../components/Container/Container';
import Search from '../../components/Search/Search';
import Icon from '../../components/Icon/Icon';
import BurgerButton from '../../components/BurgerBtn/BurgerBtn';
import NavMenu from './NavMenu';
import { useCart } from '../../hooks/useCart';

export default function Navigation() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cartCount = useCart().items.length;

  useEffect(() => {
    document.body.classList.toggle('body_locked', isMenuOpen);

    return () => {
      document.body.classList.remove('body_locked');
    };
  }, [isMenuOpen]);

  return (
    <nav aria-label="Main navigation" className="nav">
      <BurgerButton isOpen={isMenuOpen} onClick={() => setIsMenuOpen((prev) => !prev)} />
      <div className="nav__brand">
        <Logo />
      </div>
      <div className="nav__main">
        <Container>
          <NavMenu isMenuOpen={isMenuOpen} />
          <Search
            value={searchQuery}
            labelText="Введите название игры"
            placeholder="Поиск по играм..."
            name="game-search"
            onChangeHandler={(event) => {
              setSearchQuery(event.target.value);
              console.log('game search');
            }}
          />
          <NavLink to="/cart" className="nav__cart" aria-label={t('navigation.cart')}>
            <span className="nav__icon-tile nav__icon-tile_lg">
              <Icon className="nav__cart-icon" name="icon-nav-cart" />
            </span>
            {cartCount > 0 && <span className="nav__cart-count">{cartCount}</span>}
          </NavLink>
          <NavLink to="/profile" className="nav__user" aria-label={t('navigation.user')}>
            <span className="nav__icon-tile nav__icon-tile_lg">
              <Icon className="nav__user-icon" name="icon-nav-profile" />
            </span>
          </NavLink>
        </Container>
      </div>
    </nav>
  );
}
