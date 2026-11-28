import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import '../../i18n/i18n';
import i18n from '../../i18n/i18n';
import GameMediaGallery from './GameMediaGallery';

beforeEach(async () => {
  await i18n.changeLanguage('ru');
});

describe('GameMediaGallery', () => {
  it('falls back to the header image without media and hides thumbnails', () => {
    render(
      <GameMediaGallery
        gameName="Elden Ring"
        headerImage="http://example.com/header.jpg"
        trailers={[]}
        screenshots={[]}
      />,
    );

    expect(screen.getByRole('img', { name: 'Elden Ring' })).toHaveAttribute(
      'src',
      'https://example.com/header.jpg',
    );
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('skips trailers without sources and names unnamed ones', () => {
    const { container } = render(
      <GameMediaGallery
        gameName="Game"
        headerImage={null}
        trailers={[
          { name: 'Broken', thumbnailUrl: null, mp4Url: null, webmUrl: null },
          { name: null, thumbnailUrl: null, mp4Url: 'http://example.com/t.mp4', webmUrl: null },
        ]}
        screenshots={[]}
      />,
    );

    const video = container.querySelector('video');
    expect(video).toHaveAttribute('aria-label', 'Трейлер: Трейлер 1');
    expect(video).not.toHaveAttribute('poster');
    expect(video?.querySelectorAll('source')).toHaveLength(1);
    expect(screen.queryByText('Broken')).not.toBeInTheDocument();
  });

  it('renders nothing in the main view when there is no media at all', () => {
    const { container } = render(
      <GameMediaGallery gameName="Game" headerImage={null} trailers={[]} screenshots={[]} />,
    );
    expect(container.querySelector('img, video')).not.toBeInTheDocument();
  });
});
