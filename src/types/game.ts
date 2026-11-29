export interface GameNamed {
  name: string;
}

export interface GamePlatforms {
  windows: boolean;
  mac: boolean;
  linux: boolean;
}

export interface GamePriceFields {
  isFree: boolean | null;
  priceMinor: number | null;
  originalCurrency: string | null;
  discountPercent: number | null;
}

export interface GameCardData extends GamePriceFields {
  id: string;
  name: string;
  headerImage: string | null;
  genres: GameNamed[];
}

export interface GameScreenshot {
  thumbnailUrl: string;
  fullUrl: string;
}

export interface GameTrailer {
  name: string | null;
  thumbnailUrl: string | null;
  mp4Url: string | null;
  webmUrl: string | null;
}

export interface GameRequirements {
  minimum: string | null;
  recommended: string | null;
}

export interface GameDetail extends GameCardData {
  shortDescription: string | null;
  releaseDate: string | null;
  releaseDateText: string | null;
  comingSoon: boolean | null;
  developers: string[];
  publishers: string[];
  categories: GameNamed[];
  platforms: GamePlatforms;
  screenshots: GameScreenshot[];
  trailers: GameTrailer[];
  pcRequirements: GameRequirements | null;
  recommendationsTotal: number | null;
  metacriticScore: number | null;
  website: string | null;
}
