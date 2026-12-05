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

  it('reveals the cover after it loads and resets the fade for a new image', () => {
    const { container, rerender } = render(<GameCard game={discountedGame} />);
    const image = container.querySelector('img');

    if (!image) throw new Error('Expected the game cover image');

    expect(image).not.toHaveClass('game-card__image--loaded');
    fireEvent.load(image);
    expect(image).toHaveClass('game-card__image--loaded');

    const nextImage = 'https://example.com/next-cover.jpg';
    rerender(<GameCard game={{ ...discountedGame, headerImage: nextImage }} />);
    const updatedImage = container.querySelector('img');

    if (!updatedImage) throw new Error('Expected the updated game cover image');

    expect(updatedImage).toHaveAttribute('src', nextImage);
    expect(updatedImage).not.toHaveClass('game-card__image--loaded');
    fireEvent.load(updatedImage);
    expect(updatedImage).toHaveClass('game-card__image--loaded');
  });

  it('toggles the game in the cart from a button beside its price', () => {
    const onAddToCart = vi.fn();
    const onRemoveFromCart = vi.fn();
    const { rerender } = render(
      <GameCard
        game={discountedGame}
        onAddToCart={onAddToCart}
        onRemoveFromCart={onRemoveFromCart}
      />,
    );

    const addButton = screen.getByRole('button', { name: 'В корзину' });
    expect(addButton.parentElement).toHaveClass('game-card__purchase');
    expect(addButton.parentElement?.querySelector('.game-card__current-price')).toBeInTheDocument();
    fireEvent.click(addButton);
    expect(onAddToCart).toHaveBeenCalledWith(discountedGame);

    rerender(
      <GameCard
        game={discountedGame}
        onAddToCart={onAddToCart}
        onRemoveFromCart={onRemoveFromCart}
        inCart
      />,
    );
    const removeButton = screen.getByRole('button', { name: 'Убрать из корзины' });
    expect(removeButton).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(removeButton);
    expect(onRemoveFromCart).toHaveBeenCalledWith(discountedGame.id);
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
