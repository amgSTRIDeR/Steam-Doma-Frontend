import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import '../../i18n/i18n';
import { gameDetail } from '../../test/fixtures/games';
import type { GameDetail } from '../../types/game';
import { getPrimaryGalleryImage } from './galleryMedia';
import GameMediaGallery from './GameMediaGallery';

function firstRenderedImage(game: GameDetail) {
  const { container, unmount } = render(
    <GameMediaGallery
      gameName={game.name}
      headerImage={game.headerImage}
      trailers={game.trailers}
      screenshots={game.screenshots}
    />,
  );
  const main = container.querySelector('.game-details__main-media');
  const src =
    main?.querySelector('video')?.getAttribute('poster') ??
    main?.querySelector('img')?.getAttribute('src') ??
    null;
  unmount();
  return src;
}

const cases: [string, GameDetail][] = [
  ['trailer poster', gameDetail],
  ['first screenshot without trailers', { ...gameDetail, trailers: [] }],
  [
    'first screenshot when the trailer has no video',
    { ...gameDetail, trailers: [{ ...gameDetail.trailers[0], mp4Url: null, webmUrl: null }] },
  ],
  ['header image without media', { ...gameDetail, trailers: [], screenshots: [] }],
];

describe('getPrimaryGalleryImage', () => {
  it.each(cases)('matches what the gallery shows first: %s', (_, game) => {
    const expected = getPrimaryGalleryImage(game);
    expect(expected).not.toBeNull();
    expect(firstRenderedImage(game)).toBe(expected);
  });

  it('returns null for a trailer without a poster, like the gallery', () => {
    const game = { ...gameDetail, trailers: [{ ...gameDetail.trailers[0], thumbnailUrl: null }] };
    expect(getPrimaryGalleryImage(game)).toBeNull();
    expect(firstRenderedImage(game)).toBeNull();
  });
});
