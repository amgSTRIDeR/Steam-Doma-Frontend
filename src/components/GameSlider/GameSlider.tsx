import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../Button/Button';
import GameCard from '../GameCard/GameCard';
import type { GameCardData } from '../../types/game';

export interface GameSliderProps {
  title: string;
  games: GameCardData[];
  onSelect?: (gameId: string) => void;
  onAddToCart?: (game: GameCardData) => void;
  onRemoveFromCart?: (gameId: string) => void;
  isInCart?: (gameId: string) => boolean;
  onPreview?: (gameId: string) => void;
  action?: ReactNode;
  loading?: boolean;
  placeholderCount?: number;
  className?: string;
}

export default function GameSlider({
  title,
  games,
  onSelect,
  onAddToCart,
  onRemoveFromCart,
  isInCart,
  onPreview,
  action,
  loading = false,
  placeholderCount = 5,
  className,
}: GameSliderProps) {
  const { t } = useTranslation();
  const headingId = useId();
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState({ prev: false, next: false });

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanScroll({ prev: track.scrollLeft > 1, next: track.scrollLeft < maxScroll - 1 });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateScrollState);
    observer?.observe(track);
    return () => {
      track.removeEventListener('scroll', updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState, games.length, loading]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * track.clientWidth * 0.9,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      className={['game-slider', className].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
    >
      <header className="game-slider__header">
        <h2 className="game-slider__title" id={headingId}>
          {title}
        </h2>
        <div className="game-slider__actions">
          {action}
          <Button
            variant="secondary"
            size="sm"
            icon="icon-chevron-left"
            iconOnly
            aria-label={t('gameSlider.prev')}
            disabled={!canScroll.prev}
            onClick={() => scroll(-1)}
          />
          <Button
            variant="secondary"
            size="sm"
            icon="icon-chevron-right"
            iconOnly
            aria-label={t('gameSlider.next')}
            disabled={!canScroll.next}
            onClick={() => scroll(1)}
          />
        </div>
      </header>

      <ul className="game-slider__track" ref={trackRef} aria-busy={loading}>
        {loading
          ? Array.from({ length: placeholderCount }, (_, index) => (
              <li key={index} className="game-slider__slide">
                <div className="game-slider__placeholder" aria-hidden="true" />
              </li>
            ))
          : games.map((game) => (
              <li key={game.id} className="game-slider__slide">
                <GameCard
                  game={game}
                  onSelect={onSelect}
                  onAddToCart={onAddToCart}
                  onRemoveFromCart={onRemoveFromCart}
                  inCart={isInCart?.(game.id)}
                  onPreview={onPreview}
                />
              </li>
            ))}
      </ul>
    </section>
  );
}
