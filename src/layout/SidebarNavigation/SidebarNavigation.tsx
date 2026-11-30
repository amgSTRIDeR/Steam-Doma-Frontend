import { useTranslation } from 'react-i18next';
import NavigationLink from '../../components/NavigationLink/NavigationLink';
import type { IconName } from '../../components/Icon/Icon';

type SidebarLinks = 'home' | 'catalog' | 'cart' | 'about';

export default function SidebarNavigation() {
  const { t } = useTranslation();
  const links: SidebarLinks[] = ['about', 'home', 'catalog', 'cart'];
  const paths: Record<SidebarLinks, string> = {
    about: '/',
    home: '/home',
    catalog: '/catalog',
    cart: '/cart',
  };
  const icons: Record<SidebarLinks, IconName> = {
    about: 'icon-nav-about',
    home: 'icon-nav-home',
    catalog: 'icon-nav-catalog',
    cart: 'icon-nav-cart',
  };

  return (
    <>
      <nav className="sidebar__item sidebar__nav" aria-label="Sidebar Navigation">
        <h2 className="sidebar__title">{t('sidebar.navTitle')}</h2>
        <ul className="sidebar__list sidebar__list_nav">
          {links.map((link) => (
            <NavigationLink
              text={t(`navigation.${link}`)}
              name={icons[link]}
              path={paths[link]}
              key={link}
            />
          ))}
        </ul>
      </nav>
    </>
  );
}
