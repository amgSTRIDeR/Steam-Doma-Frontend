import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { tagClassName } from '../../components/Tag/tagClassName';
import type { CatalogFilterItem } from '../../queries/catalogFiltersQuery';
import { pickRandom } from '../../utils/random';

interface HomeGenresProps {
  genres: CatalogFilterItem[];
  loading?: boolean;
}

export default function HomeGenres({ genres, loading = false }: HomeGenresProps) {
  const { t } = useTranslation();
  const listRef = useRef<HTMLUListElement>(null);
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const shuffled = useMemo(() => pickRandom(genres, genres.length), [genres]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || loading) return;

    const measure = () => {
      const limit = list.clientHeight - parseFloat(getComputedStyle(list).paddingBottom || '0');
      const items = Array.from(list.children) as HTMLElement[];
      const firstHidden = items.findIndex((item) => item.offsetTop + item.offsetHeight > limit + 1);
      setVisibleCount(firstHidden === -1 ? null : firstHidden);
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [shuffled, loading]);

  if (!loading && genres.length === 0) return null;

  return (
    <section className="home__genres" aria-labelledby="home-genres-title">
      <h2 className="home__section-title" id="home-genres-title">
        {t('home.genresTitle')}
      </h2>
      <ul className="home__genre-list" ref={listRef} aria-busy={loading}>
        {loading
          ? Array.from({ length: 6 }, (_, index) => (
              <li key={index} className="home__genre-placeholder" aria-hidden="true" />
            ))
          : shuffled.map(({ id, name }, index) => {
              const hidden = visibleCount != null && index >= visibleCount;
              return (
                <li
                  key={id}
                  className={
                    hidden ? 'home__genre-item home__genre-item--hidden' : 'home__genre-item'
                  }
                  inert={hidden}
                  aria-hidden={hidden || undefined}
                >
                  <Link
                    to={`/catalog?genre=${encodeURIComponent(id)}`}
                    className={tagClassName('neutral', 'tag--interactive home__genre')}
                  >
                    {name}
                  </Link>
                </li>
              );
            })}
      </ul>
    </section>
  );
}
