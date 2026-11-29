import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import { discountedGame } from '../../test/fixtures/games';
import GameSlider from './GameSlider';

const games = Array.from({ length: 6 }, (_, index) => ({
  ...discountedGame,
  id: `game-${index}`,
  name: `Game ${index}`,
}));

beforeEach(async () => {
  await i18n.changeLanguage('ru');
});

describe('GameSlider', () => {
  it('renders a card per game and forwards selection', () => {
    const onSelect = vi.fn();
    render(<GameSlider title="Подборка" games={games} onSelect={onSelect} />);

    const region = screen.getByRole('region', { name: 'Подборка' });
    expect(within(region).getAllByRole('article')).toHaveLength(6);

    fireEvent.click(within(region).getByRole('button', { name: 'Game 2' }));
    expect(onSelect).toHaveBeenCalledWith('game-2');
  });

  it('enables arrows based on the scroll position and scrolls the track', () => {
    const { container } = render(<GameSlider title="Подборка" games={games} />);
    const track = container.querySelector('.game-slider__track') as HTMLElement;
    const prev = screen.getByRole('button', { name: 'Предыдущие игры' });
    const next = screen.getByRole('button', { name: 'Следующие игры' });

    expect(prev).toBeDisabled();
    expect(next).toBeDisabled();

    Object.defineProperty(track, 'scrollWidth', { configurable: true, value: 1000 });
    Object.defineProperty(track, 'clientWidth', { configurable: true, value: 400 });
    const scrollBy = vi.fn();
    track.scrollBy = scrollBy;
    fireEvent.scroll(track);

    expect(prev).toBeDisabled();
    expect(next).toBeEnabled();
    fireEvent.click(next);
    expect(scrollBy).toHaveBeenCalledWith(expect.objectContaining({ left: 360 }));

    track.scrollLeft = 600;
    fireEvent.scroll(track);
    expect(prev).toBeEnabled();
    expect(next).toBeDisabled();
  });

  it('shows placeholders while loading', () => {
    const { container } = render(<GameSlider title="Подборка" games={[]} loading />);
    expect(container.querySelectorAll('.game-slider__placeholder')).toHaveLength(5);
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
