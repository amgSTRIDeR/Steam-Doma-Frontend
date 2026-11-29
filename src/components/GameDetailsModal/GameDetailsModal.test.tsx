import type { MockLink } from '@apollo/client/testing';
import { MockedProvider } from '@apollo/client/testing/react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import { mockDialog } from '../../test/dialog';
import { gameDetail } from '../../test/fixtures/games';
import GameDetailsModal from './GameDetailsModal';
import { GAME_DETAILS_QUERY } from './gameDetailsQuery';
import { parseRequirements } from './parseRequirements';

const request = { query: GAME_DETAILS_QUERY, variables: { id: gameDetail.id } };
let restoreDialog: () => void;

beforeEach(async () => {
  await i18n.changeLanguage('ru');
  restoreDialog = mockDialog();
});

afterEach(() => {
  restoreDialog();
  vi.restoreAllMocks();
});

function renderModal(
  mocks: MockLink.MockedResponse[],
  props: Partial<Parameters<typeof GameDetailsModal>[0]> = {},
) {
  const onClose = vi.fn();
  const result = render(
    <MockedProvider mocks={mocks}>
      <GameDetailsModal gameId={gameDetail.id} onClose={onClose} {...props} />
    </MockedProvider>,
  );
  return { ...result, onClose };
}

describe('GameDetailsModal', () => {
  it('loads the game and shows its main details', async () => {
    const onAddToCart = vi.fn();
    renderModal([{ request, result: { data: { game: gameDetail } } }], { onAddToCart });

    expect(screen.getByRole('status')).toHaveTextContent('Загружаем информацию об игре…');

    const dialog = await screen.findByRole('dialog', { name: gameDetail.name });
    expect(within(dialog).getByText(/tactical team shooters/)).toBeInTheDocument();
    expect(within(dialog).getByText('Бесплатно')).toBeInTheDocument();
    expect(within(dialog).getByText('Ubisoft Montreal')).toBeInTheDocument();
    expect(within(dialog).getByText('Ubisoft')).toBeInTheDocument();
    expect(within(dialog).getByText('Dec 1, 2015')).toBeInTheDocument();
    expect(within(dialog).getByText('Windows')).toBeInTheDocument();
    expect(within(dialog).getByText('1 213 757')).toBeInTheDocument();

    const genres = within(dialog).getByRole('list', { name: 'Жанры' });
    expect(within(genres).getByText('Action')).toHaveClass('tag--accent');
    expect(within(dialog).getByText('Online PvP')).toHaveClass('tag--neutral');

    expect(
      within(dialog).getByText('Windows 10, Windows 11 (64-bit versions)'),
    ).toBeInTheDocument();
    expect(within(dialog).getByText('8 GB RAM')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: 'Сайт игры' })).toHaveAttribute(
      'href',
      gameDetail.website,
    );

    fireEvent.click(within(dialog).getByRole('button', { name: 'В корзину' }));
    expect(onAddToCart).toHaveBeenCalledWith(expect.objectContaining({ id: gameDetail.id }));
  });

  it('shows an "in cart" state instead of the add button', async () => {
    renderModal([{ request, result: { data: { game: gameDetail } } }], {
      onAddToCart: vi.fn(),
      isInCart: (id) => id === gameDetail.id,
    });
    const dialog = await screen.findByRole('dialog', { name: gameDetail.name });
    expect(within(dialog).getByRole('button', { name: 'В корзине' })).toBeDisabled();
    expect(within(dialog).queryByRole('button', { name: 'В корзину' })).not.toBeInTheDocument();
  });

  it('shows the trailer first and switches between trailer and screenshots', async () => {
    renderModal([{ request, result: { data: { game: gameDetail } } }]);
    const dialog = await screen.findByRole('dialog', { name: gameDetail.name });

    const thumbs = within(dialog).getByRole('list', { name: 'Трейлеры и скриншоты' });
    expect(within(thumbs).getAllByRole('button')).toHaveLength(3);

    // The trailer is selected first but does not autoplay when the modal opens.
    let video = dialog.querySelector('video');
    expect(video).toHaveAttribute('aria-label', 'Трейлер: Launch Trailer');
    expect(video).toHaveAttribute('poster', 'https://example.com/r6/trailer.jpg');
    expect(video).not.toHaveAttribute('autoplay');
    expect(Array.from(video?.querySelectorAll('source') ?? []).map((source) => source.src)).toEqual(
      ['https://example.com/r6/trailer.webm', 'https://example.com/r6/trailer.mp4'],
    );

    const second = within(thumbs).getByRole('button', { name: 'Скриншот 2' });
    fireEvent.click(second);
    expect(second).toHaveAttribute('aria-current', 'true');
    expect(dialog.querySelector('video')).not.toBeInTheDocument();
    expect(within(dialog).getByRole('img', { name: 'Скриншот 2' })).toHaveAttribute(
      'src',
      'https://example.com/r6/ss2.jpg',
    );

    fireEvent.click(within(thumbs).getByRole('button', { name: 'Трейлер: Launch Trailer' }));
    video = dialog.querySelector('video');
    expect(video).toHaveAttribute('autoplay');
  });

  it('shows an error with a retry and a not-found state', async () => {
    const { unmount } = renderModal([
      { request, error: new Error('Network down') },
      { request, result: { data: { game: gameDetail } } },
    ]);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Не удалось загрузить информацию об игре.',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Повторить' }));
    expect(await screen.findByRole('dialog', { name: gameDetail.name })).toBeInTheDocument();
    unmount();

    renderModal([{ request, result: { data: { game: null } } }]);
    expect(await screen.findByText('Игра не найдена.')).toBeInTheDocument();
  });

  it('stays closed without a game id and calls onClose from the close button', async () => {
    const { rerender, onClose } = renderModal([]);
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть информацию об игре' }));
    expect(onClose).toHaveBeenCalledTimes(1);

    rerender(
      <MockedProvider mocks={[]}>
        <GameDetailsModal gameId={null} onClose={onClose} />
      </MockedProvider>,
    );
    expect(screen.getByRole('dialog', { hidden: true })).not.toHaveAttribute('open');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});

describe('parseRequirements', () => {
  it('extracts labelled list items as plain text', () => {
    expect(parseRequirements(gameDetail.pcRequirements?.minimum)).toEqual([
      { label: 'OS', value: 'Windows 10, Windows 11 (64-bit versions)' },
      { label: 'Memory', value: '8 GB RAM' },
    ]);
  });

  it('falls back to plain text and never renders markup', () => {
    expect(parseRequirements(null)).toEqual([]);
    expect(parseRequirements('<p>Any PC</p>')).toEqual([{ label: null, value: 'Any PC' }]);
    expect(parseRequirements('<img src=x onerror="alert(1)">')).toEqual([]);
  });
});
