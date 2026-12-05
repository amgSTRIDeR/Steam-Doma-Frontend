import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import Tag from '../Tag/Tag';
import type { GameCardData } from '../../types/game';
import { getGamePrice } from '../../utils/price';

export interface GameCardProps {
  game: GameCardData;
  onSelect?: (gameId: string) => void;
  onAddToCart?: (game: GameCardData) => void;
  onRemoveFromCart?: (gameId: string) => void;
  inCart?: boolean;
  onPreview?: (gameId: string) => void;
  maxGenres?: number;
  className?: string;
  actions?: ReactNode;
}

export default function GameCard({
  game,
  onSelect,
  onAddToCart,
  onRemoveFromCart,
  inCart = false,
  onPreview,
  maxGenres = 2,
  className,
  actions,
}: GameCardProps) {
  const { t } = useTranslation();
  const [imageState, setImageState] = useState<{
    src: string;
    status: 'loaded' | 'error';
  } | null>(null);
  const price = getGamePrice(game);
  const headerImage = game.headerImage;
  const imageStatus = imageState?.src === headerImage ? imageState.status : undefined;
  const imageLoading = Boolean(headerImage && imageStatus === undefined);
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
      <div
        className={['game-card__media', imageLoading && 'game-card__media--loading']
          .filter(Boolean)
          .join(' ')}
      >
        {headerImage && imageStatus !== 'error' ? (
          <img
            className={['game-card__image', imageStatus === 'loaded' && 'game-card__image--loaded']
              .filter(Boolean)
              .join(' ')}
            src={headerImage}
            alt=""
            loading="lazy"
            onLoad={() => setImageState({ src: headerImage, status: 'loaded' })}
            onError={() => setImageState({ src: headerImage, status: 'error' })}
          />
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
          <div className="game-card__purchase">
            <span className="game-card__current-price">
              {price.isFree ? t('game.free') : (price.current ?? t('game.noPrice'))}
            </span>
            {onAddToCart && (!inCart || onRemoveFromCart) && (
              <Button
                variant={inCart ? 'secondary' : 'primary'}
                size="sm"
                icon={inCart ? 'icon-check' : 'icon-cart'}
                iconOnly
                className="game-card__cart-toggle"
                aria-label={t(inCart ? 'gameDetails.removeFromCart' : 'gameDetails.addToCart')}
                aria-pressed={inCart}
                onClick={() => (inCart ? onRemoveFromCart?.(game.id) : onAddToCart(game))}
              />
            )}
          </div>
        </div>
      </div>

      {actions && <div className="game-card__actions">{actions}</div>}
    </article>
  );
}
