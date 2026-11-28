import type { GameCardData, GameDetail } from '../../types/game';

export const discountedGame: GameCardData = {
  id: 'witcher-3',
  name: 'The Witcher 3: Wild Hunt',
  headerImage: 'https://example.com/witcher.jpg',
  genres: [{ name: 'RPG' }, { name: 'Adventure' }, { name: 'Open World' }],
  isFree: false,
  priceMinor: 999,
  originalCurrency: 'USD',
  discountPercent: 75,
};

// Trimmed copy of a real `game(id)` response from the backend.
export const gameDetail: GameDetail = {
  id: '6b064915c1cc20b89f7ae10f',
  name: "Tom Clancy's Rainbow Six® Siege X",
  shortDescription:
    'Rainbow Six Siege X is the reference in tactical team shooters, where elite strategy and execution triumph.',
  isFree: true,
  priceMinor: 0,
  originalCurrency: null,
  discountPercent: null,
  headerImage: 'https://example.com/r6/header.jpg',
  releaseDate: null,
  releaseDateText: 'Dec 1, 2015',
  comingSoon: false,
  developers: ['Ubisoft Montreal'],
  publishers: ['Ubisoft'],
  genres: [{ name: 'Action' }, { name: 'Free To Play' }],
  categories: [{ name: 'Single-player' }, { name: 'Online PvP' }],
  platforms: { windows: true, mac: false, linux: false },
  screenshots: [
    {
      thumbnailUrl: 'https://example.com/r6/ss1.600.jpg',
      fullUrl: 'https://example.com/r6/ss1.jpg',
    },
    {
      thumbnailUrl: 'https://example.com/r6/ss2.600.jpg',
      fullUrl: 'https://example.com/r6/ss2.jpg',
    },
  ],
  trailers: [
    {
      name: 'Launch Trailer',
      thumbnailUrl: 'https://example.com/r6/trailer.jpg',
      mp4Url: 'http://example.com/r6/trailer.mp4',
      webmUrl: 'http://example.com/r6/trailer.webm',
    },
  ],
  pcRequirements: {
    minimum:
      '<strong>Minimum:</strong><br><ul class="bb_ul"><li><strong>OS:</strong> Windows 10, Windows 11 (64-bit versions)<br></li><li><strong>Memory:</strong> 8 GB RAM<br></li></ul>',
    recommended: null,
  },
  recommendationsTotal: 1213757,
  metacriticScore: null,
  website: 'http://rainbow6.ubi.com/',
};
