import type { GameDetail } from '../../types/game';
import { toHttps } from '../../utils/url';

export function getPrimaryGalleryImage({
  headerImage,
  trailers,
  screenshots,
}: Pick<GameDetail, 'headerImage' | 'trailers' | 'screenshots'>): string | null {
  const trailer = trailers.find(({ mp4Url, webmUrl }) => mp4Url || webmUrl);
  if (trailer) return toHttps(trailer.thumbnailUrl);
  if (screenshots.length > 0) return toHttps(screenshots[0].fullUrl);
  return toHttps(headerImage);
}
