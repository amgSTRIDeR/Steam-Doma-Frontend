import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Icon from '../Icon/Icon';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const { t } = useTranslation();

  return (
    <nav aria-label="Breadcrumbs" className="breadcrumbs">
      <ul className="breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={item.label}
              className="breadcrumbs__item"
              aria-current={isLast ? 'page' : undefined}
            >
              {item.to ? (
                <Link to={item.to} className="breadcrumbs__link">
                  {t(item.label)}
                </Link>
              ) : (
                <span>{t(item.label)}</span>
              )}

              {!isLast && <Icon name="icon-chevron-right" className="breadcrumbs__icon" />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
