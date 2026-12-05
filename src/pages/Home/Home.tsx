import { useMemo, useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import GameDetailsModal from '../../components/GameDetailsModal/GameDetailsModal';
import { usePrefetchGameDetails } from '../../components/GameDetailsModal/usePrefetchGameDetails';
import { usePreloadGameMedia } from '../../components/GameDetailsModal/usePreloadGameMedia';
import GameSlider from '../../components/GameSlider/GameSlider';
import Icon from '../../components/Icon/Icon';
import { CATALOG_FILTERS_QUERY, type CatalogFilterItem } from '../../queries/catalogFiltersQuery';
import { HOME_PAGE_GAMES_QUERY } from '../../queries/homeGamesQuery';
import { pickRandom } from '../../utils/random';
import HomeGenres from './HomeGenres';
import HomeHero from './HomeHero';
import { useCart } from '../../hooks/useCart';
import './_home.scss';

export const HOME_FEATURED_COUNT = 11;

const EMPTY_GENRES: CatalogFilterItem[] = [];

export default function Home() {
  const { t } = useTranslation();
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const games = useQuery(HOME_PAGE_GAMES_QUERY);
  const filters = useQuery(CATALOG_FILTERS_QUERY);

  const [featured = null, ...recommended] = useMemo(
    () => pickRandom(games.data?.games.items ?? [], HOME_FEATURED_COUNT),
    [games.data],
  );
  usePrefetchGameDetails(recommended.map(({ id }) => id));
  const preloadGameMedia = usePreloadGameMedia();
  const gamesLoading = games.loading && !games.data;
  const gamesFailed = !!games.error && !games.data;
  const genres = filters.data?.catalogFilters.genres ?? EMPTY_GENRES;
  const { addItem, removeItem, hasItem } = useCart();

  return (
    <section className="home" aria-labelledby="home-title">
      <header className="home__header">
        <p className="home__eyebrow">{t('home.eyebrow')}</p>
        <h1 className="home__title" id="home-title">
          {t('home.title')}
        </h1>
        <p className="home__description">{t('home.description')}</p>
      </header>

      {gamesFailed ? (
        <div className="home__error" role="alert">
          <p>{t('home.loadError')}</p>
          <Button
            variant="secondary"
            size="sm"
            icon="icon-refresh-cw"
            onClick={() => games.refetch()}
          >
            {t('home.retry')}
          </Button>
        </div>
      ) : (
        <HomeHero
          game={featured}
          loading={gamesLoading}
          onOpen={setSelectedGameId}
          onPreview={preloadGameMedia}
        />
      )}

      <HomeGenres genres={genres} loading={filters.loading} />

      {!gamesFailed && (
        <GameSlider
          className="home__recommended"
          title={t('home.recommendedTitle')}
          games={recommended}
          loading={gamesLoading}
          onSelect={setSelectedGameId}
          onAddToCart={addItem}
          onRemoveFromCart={removeItem}
          isInCart={hasItem}
          onPreview={preloadGameMedia}
          action={
            <Link to="/catalog" className="home__catalog-link">
              {t('home.allCatalog')}
              <Icon name="icon-arrow-right" className="home__catalog-link-icon" />
            </Link>
          }
        />
      )}

      <GameDetailsModal
        gameId={selectedGameId}
        onClose={() => setSelectedGameId(null)}
        onAddToCart={addItem}
        isInCart={hasItem}
      />
    </section>
  );
}
