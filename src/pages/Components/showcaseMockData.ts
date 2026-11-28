import type { FilterOptions } from '../../components/FiltersModal/filterTypes';
import type { GameDetail } from '../../types/game';

const steamImage = (appId: number, file = 'header.jpg') =>
  `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/${file}`;

const noRequirements = { minimum: null, recommended: null };

export const SHOWCASE_GAMES: GameDetail[] = [
  {
    id: 'mock-witcher-3',
    name: 'The Witcher 3: Wild Hunt',
    shortDescription:
      'You are Geralt of Rivia, mercenary monster slayer. Before you stands a war-torn, monster-infested continent you can explore at will.',
    isFree: false,
    priceMinor: 999,
    originalCurrency: 'USD',
    discountPercent: 75,
    headerImage: steamImage(292030),
    releaseDate: null,
    releaseDateText: 'May 18, 2015',
    comingSoon: false,
    developers: ['CD PROJEKT RED'],
    publishers: ['CD PROJEKT RED'],
    genres: [{ name: 'RPG' }, { name: 'Adventure' }],
    categories: [{ name: 'Single-player' }, { name: 'Steam Achievements' }],
    platforms: { windows: true, mac: false, linux: false },
    screenshots: [],
    trailers: [],
    pcRequirements: {
      minimum:
        '<ul><li><strong>OS:</strong> 64-bit Windows 10/11</li><li><strong>Memory:</strong> 6 GB RAM</li><li><strong>Storage:</strong> 50 GB available space</li></ul>',
      recommended: null,
    },
    recommendationsTotal: 723000,
    metacriticScore: 93,
    website: 'https://www.thewitcher.com/',
  },
  {
    id: 'mock-cyberpunk-2077',
    name: 'Cyberpunk 2077',
    shortDescription:
      'Cyberpunk 2077 is an open-world, action-adventure RPG set in the dark future of Night City.',
    isFree: false,
    priceMinor: 1999,
    originalCurrency: 'USD',
    discountPercent: 67,
    headerImage: steamImage(1091500),
    releaseDate: null,
    releaseDateText: 'Dec 9, 2020',
    comingSoon: false,
    developers: ['CD PROJEKT RED'],
    publishers: ['CD PROJEKT RED'],
    genres: [{ name: 'RPG' }, { name: 'Action' }],
    categories: [{ name: 'Single-player' }, { name: 'Full controller support' }],
    platforms: { windows: true, mac: true, linux: false },
    screenshots: [],
    trailers: [],
    pcRequirements: noRequirements,
    recommendationsTotal: 690000,
    metacriticScore: 86,
    website: null,
  },
  {
    id: 'mock-elden-ring',
    name: 'Elden Ring',
    shortDescription:
      'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
    isFree: false,
    priceMinor: 3999,
    originalCurrency: 'USD',
    discountPercent: 33,
    headerImage: steamImage(1245620),
    releaseDate: null,
    releaseDateText: 'Feb 24, 2022',
    comingSoon: false,
    developers: ['FromSoftware, Inc.'],
    publishers: ['Bandai Namco Entertainment'],
    genres: [{ name: 'RPG' }, { name: 'Action' }],
    categories: [{ name: 'Single-player' }, { name: 'Online PvP' }, { name: 'Online Co-op' }],
    platforms: { windows: true, mac: false, linux: false },
    screenshots: [],
    trailers: [],
    pcRequirements: noRequirements,
    recommendationsTotal: 820000,
    metacriticScore: 94,
    website: null,
  },
  {
    id: 'mock-baldurs-gate-3',
    name: "Baldur's Gate 3",
    shortDescription:
      'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival.',
    isFree: false,
    priceMinor: 5999,
    originalCurrency: 'USD',
    discountPercent: null,
    headerImage: steamImage(1086940),
    releaseDate: null,
    releaseDateText: 'Aug 3, 2023',
    comingSoon: false,
    developers: ['Larian Studios'],
    publishers: ['Larian Studios'],
    genres: [{ name: 'RPG' }, { name: 'Strategy' }],
    categories: [{ name: 'Single-player' }, { name: 'Online Co-op' }],
    platforms: { windows: true, mac: true, linux: false },
    screenshots: [],
    trailers: [],
    pcRequirements: noRequirements,
    recommendationsTotal: 640000,
    metacriticScore: 96,
    website: null,
  },
  {
    // Trimmed copy of a real `game(id)` response, to show a free game with screenshots.
    id: '6b064915c1cc20b89f7ae10f',
    name: "Tom Clancy's Rainbow Six® Siege X",
    shortDescription:
      'Rainbow Six Siege X is the reference in tactical team shooters, where elite strategy and execution triumph. Enjoy free access to Quick Match, Unranked and Dual Front game modes with a selection of operators.',
    isFree: true,
    priceMinor: 0,
    originalCurrency: null,
    discountPercent: null,
    headerImage: steamImage(359550, 'dc3570350a99ecc4dd77f83fad47787f7eca89f7/header.jpg'),
    releaseDate: null,
    releaseDateText: 'Dec 1, 2015',
    comingSoon: false,
    developers: ['Ubisoft Montreal'],
    publishers: ['Ubisoft'],
    genres: [{ name: 'Action' }, { name: 'Free To Play' }],
    categories: [
      { name: 'Single-player' },
      { name: 'Multi-player' },
      { name: 'PvP' },
      { name: 'Online PvP' },
      { name: 'Co-op' },
      { name: 'Full controller support' },
      { name: 'In-App Purchases' },
    ],
    platforms: { windows: true, mac: false, linux: false },
    screenshots: [
      '9d09f2d6a272e97d5799d4d8442e291bfbada867',
      '0f805e2ed6861ff29cab1da2d774e4444d779e57',
      'eab99354ab088430336268f021ad14267257d293',
      '7775eaf638491a92f348f2add394828deb77c125',
      'cefbe91964e22a4c3fb71e68a248d57ebedbf4ab',
    ].map((hash) => ({
      thumbnailUrl: steamImage(359550, `${hash}/ss_${hash}.600x338.jpg`),
      fullUrl: steamImage(359550, `${hash}/ss_${hash}.1920x1080.jpg`),
    })),
    trailers: [
      {
        name: 'Launch Trailer',
        thumbnailUrl: steamImage(
          257154992,
          '361c06ec9932746dc98885b5ec7b46de6ceffb39/movie_600x337.jpg',
        ),
        // http as returned by the API; the gallery upgrades it to https.
        mp4Url:
          'http://video.akamai.steamstatic.com/store_trailers/257154992/movie_max.mp4?t=1749570261',
        webmUrl:
          'http://video.akamai.steamstatic.com/store_trailers/257154992/movie_max_vp9.webm?t=1749570261',
      },
    ],
    pcRequirements: {
      minimum:
        '<strong>Minimum:</strong><br><ul class="bb_ul"><li><strong>OS:</strong> Windows 10, Windows 11 (64-bit versions)<br></li><li><strong>Processor:</strong> AMD Ryzen 3 3100 / Intel i3-8100<br></li><li><strong>Memory:</strong> 8 GB RAM<br></li><li><strong>Graphics:</strong> Nvidia GTX 1650 4GB / AMD RX 5500XT 4GB / Intel ARC A380 6GB<br></li><li><strong>DirectX:</strong> Version 12<br></li><li><strong>Storage:</strong> 65 GB available space<br></li></ul>',
      recommended: null,
    },
    recommendationsTotal: 1213757,
    metacriticScore: null,
    website: 'http://rainbow6.ubi.com/',
  },
];

export const SHOWCASE_FILTER_OPTIONS: FilterOptions = {
  genres: ['RPG', 'Action', 'Adventure', 'Strategy', 'Free To Play', 'Indie', 'Simulation'].map(
    (label, index) => ({ id: `genre-${index}`, label }),
  ),
  categories: [
    'Single-player',
    'Multi-player',
    'Online Co-op',
    'Online PvP',
    'Steam Achievements',
  ].map((label, index) => ({ id: `category-${index}`, label })),
  platforms: ['Windows', 'macOS', 'Linux'].map((label, index) => ({
    id: `platform-${index}`,
    label,
  })),
};
