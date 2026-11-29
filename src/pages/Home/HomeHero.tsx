import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import Button from '../../components/Button/Button';
import { GAME_DETAILS_QUERY } from '../../components/GameDetailsModal/gameDetailsQuery';
import Tag from '../../components/Tag/Tag';
import type { GameCardData } from '../../types/game';
import { getGamePrice } from '../../utils/price';

interface HomeHeroProps {
  game: GameCardData | null;
  loading?: boolean;
  onOpen: (gameId: string) => void;
  onPreview?: (gameId: string) => void;
}

export default function HomeHero({ game, loading = false, onOpen, onPreview }: HomeHeroProps) {
  const { t } = useTranslation();
  const { data } = useQuery(GAME_DETAILS_QUERY, {
    variables: { id: game?.id ?? '' },
    skip: !game,
  });

  if (!game) {
    return loading ? <div className="home-hero home-hero--placeholder" aria-busy="true" /> : null;
  }

  const details = data?.game?.id === game.id ? data.game : null;
  const price = getGamePrice(game);
  const image = details?.screenshots[0]?.fullUrl ?? game.headerImage;
  const labels = [
    ...game.genres.slice(0, 2).map(({ name }) => name),
    ...(details?.categories.slice(0, 1).map(({ name }) => name) ?? []),
  ];

  return (
    <section
      className={image ? 'home-hero' : 'home-hero home-hero--no-media'}
      aria-labelledby="home-hero-title"
    >
      {image && <img className="home-hero__backdrop" src={image} alt="" aria-hidden="true" />}
      <div className="home-hero__content">
        <Tag variant="accent" className="home-hero__badge">
          {t('home.featuredBadge')}
        </Tag>
        <h2 className="home-hero__title" id="home-hero-title">
          {game.name}
        </h2>
        {labels.length > 0 && <p className="home-hero__labels">{labels.join(' · ')}</p>}
        <div className="home-hero__price">
          {price.discountPercent != null && <Tag variant="success">−{price.discountPercent}%</Tag>}
          {price.original && (
            <span className="home-hero__old-price">
              <span className="visually-hidden">{t('game.originalPrice')} </span>
              {price.original}
            </span>
          )}
          <span className="home-hero__current-price">
            {price.isFree ? t('game.free') : (price.current ?? t('game.noPrice'))}
          </span>
        </div>
        <Button
          icon="icon-arrow-right"
          onClick={() => onOpen(game.id)}
          onPointerEnter={onPreview && (() => onPreview(game.id))}
          onFocus={onPreview && (() => onPreview(game.id))}
        >
          {t('home.viewGame')}
        </Button>
      </div>
      {image && (
        <div className="home-hero__media">
          <img className="home-hero__image" src={image} alt="" />
        </div>
      )}
    </section>
  );
}
