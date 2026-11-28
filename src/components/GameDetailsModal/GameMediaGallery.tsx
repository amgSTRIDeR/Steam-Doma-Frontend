import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../Icon/Icon';
import type { GameScreenshot, GameTrailer } from '../../types/game';
import { toHttps } from '../../utils/url';

type MediaItem =
  | {
      kind: 'video';
      key: string;
      label: string;
      thumbnail: string | null;
      webm: string | null;
      mp4: string | null;
    }
  | { kind: 'image'; key: string; label: string; thumbnail: string; full: string };

export interface GameMediaGalleryProps {
  gameName: string;
  headerImage: string | null;
  trailers: GameTrailer[];
  screenshots: GameScreenshot[];
}

export default function GameMediaGallery({
  gameName,
  headerImage,
  trailers,
  screenshots,
}: GameMediaGalleryProps) {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const media: MediaItem[] = [
    ...trailers
      .filter((trailer) => trailer.mp4Url || trailer.webmUrl)
      .map((trailer, index): MediaItem => {
        const name = trailer.name ?? t('gameDetails.trailerFallback', { index: index + 1 });
        return {
          kind: 'video',
          key: `video-${trailer.mp4Url ?? trailer.webmUrl}`,
          label: t('gameDetails.trailer', { name }),
          thumbnail: toHttps(trailer.thumbnailUrl),
          webm: toHttps(trailer.webmUrl),
          mp4: toHttps(trailer.mp4Url),
        };
      }),
    ...screenshots.map((shot, index): MediaItem => ({
      kind: 'image',
      key: `image-${shot.fullUrl}`,
      label: t('gameDetails.screenshot', { index: index + 1 }),
      thumbnail: toHttps(shot.thumbnailUrl),
      full: toHttps(shot.fullUrl),
    })),
  ];
  const active = media[activeIndex];
  const fallbackImage = toHttps(headerImage);

  function select(index: number) {
    setActiveIndex(index);
    setAutoPlay(true);
  }

  return (
    <div className="game-details__gallery">
      <div className="game-details__main-media">
        {active?.kind === 'video' ? (
          <video
            key={active.key}
            className="game-details__main-video"
            controls
            playsInline
            preload="metadata"
            autoPlay={autoPlay}
            poster={active.thumbnail ?? undefined}
            aria-label={active.label}
          >
            {active.webm && <source src={active.webm} type="video/webm" />}
            {active.mp4 && <source src={active.mp4} type="video/mp4" />}
          </video>
        ) : active?.kind === 'image' ? (
          <img className="game-details__main-image" src={active.full} alt={active.label} />
        ) : (
          fallbackImage && (
            <img className="game-details__main-image" src={fallbackImage} alt={gameName} />
          )
        )}
      </div>

      {media.length > 1 && (
        <ul className="game-details__thumbs" aria-label={t('gameDetails.media')}>
          {media.map((item, index) => (
            <li key={item.key}>
              <button
                type="button"
                className={`game-details__thumb game-details__thumb--${item.kind}`}
                aria-label={item.label}
                aria-current={index === activeIndex}
                onClick={() => select(index)}
              >
                {item.thumbnail && <img src={item.thumbnail} alt="" loading="lazy" />}
                {item.kind === 'video' && (
                  <span className="game-details__play" aria-hidden="true">
                    <Icon name="icon-play" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
