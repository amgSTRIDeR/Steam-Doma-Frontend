import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import { discountedGame } from '../../test/fixtures/games';
import GameCard from './GameCard';

beforeEach(async () => {
  await i18n.changeLanguage('ru');
});

describe('GameCard', () => {
  it('shows the cover, discount, genres and both prices', () => {
    const { container } = render(<GameCard game={discountedGame} />);

    expect(screen.getByRole('heading', { name: 'The Witcher 3: Wild Hunt' })).toBeInTheDocument();
    expect(container.querySelector('img')).toHaveAttribute('src', discountedGame.headerImage);
    expect(screen.getByText('−75%')).toHaveClass('tag--success');
    expect(screen.getByText('RPG · Adventure')).toBeInTheDocument();
    expect(screen.getByText('$9.99')).toBeInTheDocument();
    expect(screen.getByText('$39.96')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onSelect with the game id when the card is activated', () => {
    const onSelect = vi.fn();
    render(<GameCard game={discountedGame} onSelect={onSelect} />);

    fireEvent.click(screen.getByRole('button', { name: 'The Witcher 3: Wild Hunt' }));
    expect(onSelect).toHaveBeenCalledWith('witcher-3');
  });

  it('handles free games, unknown prices and missing covers', () => {
    const { container, rerender } = render(
      <GameCard game={{ ...discountedGame, headerImage: null, isFree: true, priceMinor: 0 }} />,
    );
    expect(screen.getByText('Бесплатно')).toBeInTheDocument();
    expect(container.querySelector('img')).not.toBeInTheDocument();
    expect(screen.queryByText(/%/)).not.toBeInTheDocument();

    rerender(<GameCard game={{ ...discountedGame, genres: [], priceMinor: null }} />);
    expect(screen.getByText('Цена не указана')).toBeInTheDocument();
  });

  it('calls onPreview on hover and keyboard focus', () => {
    const onPreview = vi.fn();
    render(<GameCard game={discountedGame} onSelect={vi.fn()} onPreview={onPreview} />);

    fireEvent.pointerEnter(screen.getByRole('article'));
    fireEvent.focus(screen.getByRole('button', { name: 'The Witcher 3: Wild Hunt' }));
    expect(onPreview).toHaveBeenCalledTimes(2);
    expect(onPreview).toHaveBeenCalledWith('witcher-3');
  });
});
