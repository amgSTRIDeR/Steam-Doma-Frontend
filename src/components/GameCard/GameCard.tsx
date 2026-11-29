import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon/Icon';
import Tag from '../Tag/Tag';
import type { GameCardData } from '../../types/game';
import { getGamePrice } from '../../utils/price';

export interface GameCardProps {
  game: GameCardData;
  onSelect?: (gameId: string) => void;
  onPreview?: (gameId: string) => void;
  maxGenres?: number;
  className?: string;
  actions?: ReactNode; // New slot for the "Убрать" button
}

export default function GameCard({
  game,
  onSelect,
  onPreview,
  maxGenres = 2,
  className,
  actions,
}: GameCardProps) {
  const { t } = useTranslation();
  const price = getGamePrice(game);
  const genres = game.genres
    .slice(0, maxGenres)
    .map(({ name }) => name)
    .join(' · ');

  return (
    <article
      className={['game-card', onSelect && 'game-card--interactive', className]
        .filter(Boolean)
        .join(' ')}
      onPointerEnter={onPreview && (() => onPreview(game.id))}
      onFocus={onPreview && (() => onPreview(game.id))}
    >
      <div className="game-card__media">
        {game.headerImage ? (
          <img className="game-card__image" src={game.headerImage} alt="" loading="lazy" />
        ) : (
          <Icon name="icon-gamepad" className="game-card__placeholder" />
        )}
        {price.discountPercent != null && (
          <Tag variant="success" className="game-card__discount">
            −{price.discountPercent}%
          </Tag>
        )}
      </div>

      <div className="game-card__body">
        <h3 className="game-card__title" title={game.name}>
          {onSelect ? (
            <button type="button" className="game-card__link" onClick={() => onSelect(game.id)}>
              {game.name}
            </button>
          ) : (
            game.name
          )}
        </h3>
        {genres && <p className="game-card__genres">{genres}</p>}

        <div className="game-card__price">
          {price.original && (
            <span className="game-card__old-price">
              <span className="visually-hidden">{t('game.originalPrice')} </span>
              {price.original}
            </span>
          )}
          <span className="game-card__current-price">
            {price.isFree ? t('game.free') : (price.current ?? t('game.noPrice'))}
          </span>
        </div>
      </div>

      {actions && <div className="game-card__actions">{actions}</div>}
    </article>
  );
}
