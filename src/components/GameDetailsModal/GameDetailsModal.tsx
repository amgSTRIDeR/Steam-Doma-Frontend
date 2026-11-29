import type { ReactNode } from 'react';
import { useQuery } from '@apollo/client/react';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import Modal from '../Modal/Modal';
import Tag from '../Tag/Tag';
import type { GameDetail, GamePlatforms } from '../../types/game';
import { getGamePrice } from '../../utils/price';
import { GAME_DETAILS_QUERY } from './gameDetailsQuery';
import GameMediaGallery from './GameMediaGallery';
import { parseRequirements } from './parseRequirements';

const PLATFORM_LABELS: Record<keyof GamePlatforms, string> = {
  windows: 'Windows',
  mac: 'macOS',
  linux: 'Linux',
};

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="game-details__fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export interface GameDetailsContentProps {
  game: GameDetail;
  onAddToCart?: (game: GameDetail) => void;
  inCart?: boolean;
}

export function GameDetailsContent({ game, onAddToCart, inCart = false }: GameDetailsContentProps) {
  const { t, i18n } = useTranslation();
  const price = getGamePrice(game);
  const platforms = (Object.keys(PLATFORM_LABELS) as (keyof GamePlatforms)[]).filter(
    (platform) => game.platforms[platform],
  );
  const requirements = parseRequirements(game.pcRequirements?.minimum);
  const releaseDate = game.comingSoon
    ? t('gameDetails.comingSoon')
    : (game.releaseDateText ??
      (game.releaseDate
        ? new Intl.DateTimeFormat(i18n.language, { dateStyle: 'long' }).format(
            new Date(game.releaseDate),
          )
        : null));

  return (
    <div className="game-details">
      <GameMediaGallery
        gameName={game.name}
        headerImage={game.headerImage}
        trailers={game.trailers}
        screenshots={game.screenshots}
      />

      <div className="game-details__summary">
        {game.shortDescription && (
          <p className="game-details__description">{game.shortDescription}</p>
        )}

        {game.genres.length > 0 && (
          <ul className="game-details__tags" aria-label={t('gameDetails.genres')}>
            {game.genres.map(({ name }) => (
              <li key={name}>
                <Tag variant="accent">{name}</Tag>
              </li>
            ))}
          </ul>
        )}

        <div className="game-details__buy">
          <div className="game-details__price">
            {price.discountPercent != null && (
              <Tag variant="success">−{price.discountPercent}%</Tag>
            )}
            {price.original && (
              <span className="game-details__old-price">
                <span className="visually-hidden">{t('game.originalPrice')} </span>
                {price.original}
              </span>
            )}
            <span className="game-details__current-price">
              {price.isFree ? t('game.free') : (price.current ?? t('game.noPrice'))}
            </span>
          </div>
          {onAddToCart && (
            <Button
              icon={inCart ? 'icon-check' : 'icon-cart'}
              variant={inCart ? 'secondary' : 'primary'}
              disabled={inCart}
              onClick={() => onAddToCart(game)}
            >
              {inCart ? t('gameDetails.inCart') : t('gameDetails.addToCart')}
            </Button>
          )}
        </div>

        <dl className="game-details__facts">
          {game.developers.length > 0 && (
            <Fact label={t('gameDetails.developer')}>{game.developers.join(', ')}</Fact>
          )}
          {game.publishers.length > 0 && (
            <Fact label={t('gameDetails.publisher')}>{game.publishers.join(', ')}</Fact>
          )}
          {releaseDate && <Fact label={t('gameDetails.releaseDate')}>{releaseDate}</Fact>}
          {platforms.length > 0 && (
            <Fact label={t('gameDetails.platforms')}>
              {platforms.map((platform) => PLATFORM_LABELS[platform]).join(', ')}
            </Fact>
          )}
          {game.recommendationsTotal != null && (
            <Fact label={t('gameDetails.reviews')}>
              {new Intl.NumberFormat(i18n.language).format(game.recommendationsTotal)}
            </Fact>
          )}
          {game.metacriticScore != null && <Fact label="Metacritic">{game.metacriticScore}</Fact>}
        </dl>

        {game.website && (
          <a
            className="game-details__website"
            href={game.website}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('gameDetails.website')}
          </a>
        )}
      </div>

      {game.categories.length > 0 && (
        <section className="game-details__section">
          <h3 className="game-details__heading">{t('gameDetails.features')}</h3>
          <ul className="game-details__tags">
            {game.categories.map(({ name }) => (
              <li key={name}>
                <Tag>{name}</Tag>
              </li>
            ))}
          </ul>
        </section>
      )}

      {requirements.length > 0 && (
        <section className="game-details__section">
          <h3 className="game-details__heading">{t('gameDetails.requirements')}</h3>
          <dl className="game-details__requirements">
            {requirements.map(({ label, value }, index) => (
              <div key={`${label}-${index}`} className="game-details__requirement">
                {label && <dt>{label}</dt>}
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}

export interface GameDetailsModalProps {
  gameId: string | null;
  onClose: () => void;
  onAddToCart?: (game: GameDetail) => void;
  isInCart?: (gameId: string) => boolean;
}

export default function GameDetailsModal({
  gameId,
  onClose,
  onAddToCart,
  isInCart,
}: GameDetailsModalProps) {
  const { t } = useTranslation();
  const { data, loading, error, refetch } = useQuery(GAME_DETAILS_QUERY, {
    variables: { id: gameId ?? '' },
    skip: !gameId,
  });
  const game = data?.game ?? null;

  let content: ReactNode;
  if (loading && !game) {
    content = (
      <p className="game-details__status" role="status">
        {t('gameDetails.loading')}
      </p>
    );
  } else if (error && !game) {
    content = (
      <div className="game-details__status" role="alert">
        <p>{t('gameDetails.loadError')}</p>
        <Button variant="secondary" size="sm" icon="icon-refresh-cw" onClick={() => refetch()}>
          {t('gameDetails.retry')}
        </Button>
      </div>
    );
  } else if (!game) {
    content = (
      <p className="game-details__status" role="status">
        {t('gameDetails.notFound')}
      </p>
    );
  } else {
    content = (
      <GameDetailsContent
        key={game.id}
        game={game}
        onAddToCart={onAddToCart}
        inCart={isInCart?.(game.id) ?? false}
      />
    );
  }

  return (
    <Modal
      open={gameId != null}
      onClose={onClose}
      title={game?.name ?? t('gameDetails.title')}
      closeLabel={t('gameDetails.close')}
      size="lg"
    >
      {gameId != null && content}
    </Modal>
  );
}
