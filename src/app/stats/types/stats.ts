/**
 * Canonical Misfitz Game Content API player response.
 * This is the API's `data` object, stored and consumed without normalization.
 */

export interface StatsResponse {
  player: PlayerData;
  heroes: HeroData[];
  matchStats: MatchStats;
  gear: GearStats;
  relics: RelicsStats;
  seasons: Record<string, SeasonData>;
  badges: string[];
  [key: string]: unknown;
}

export interface PlayerData {
  id: string;
  name: string;
  fameLevel: number;
  createdAt: string;
  [key: string]: unknown;
}

export interface HeroData {
  id: string;
  name: string;
  stats: HeroStats;
  [key: string]: unknown;
}

export interface HeroStats {
  level?: number;
  time: number;
  started: number;
  games: number;
  extracted: number;
  kills: number;
  [key: string]: unknown;
}

export interface MatchStats {
  time: number;
  started: number;
  played: number;
  extracted: number;
  extractRate: number;
  kills: number;
  deaths: number;
  longestRun: number;
  runsAbandoned: number;
  relicsCollected: number;
  relicsExtracted: number;
  teamUps: number;
  teammatesRevived: number;
  currentExtractionStreak: number;
  bestExtractionStreak: number;
  botsKilled: number;
  miniBossesKilled: number;
  worldBossesKilled: number;
  bountiesSurvived: number;
  bountiesClaimed: number;
  biggestExtraction: number;
  blueprintsExtracted: number;
  skinsUnlocked: number;
  secretCodesCracked: string;
  [key: string]: number | string;
}

export interface GearStats {
  total: number;
  blueprintsUnlocked: number;
  mythicOwned: number;
  byRarity: Record<string, number>;
  byPart: Record<string, number>;
  [key: string]: unknown;
}

export interface RelicRarityCounts {
  common: number;
  rare: number;
  epic: number;
  legendary: number;
  mythic: number;
  [rarity: string]: number;
}

export interface RelicSeasonData {
  season: string;
  seasonId: string;
  totalOpened: number;
  uniqueCollected: number;
  byRarity: RelicRarityCounts;
  [key: string]: unknown;
}

export interface RelicsStats {
  totalOpened: number;
  uniqueCollected: number;
  byRarity: RelicRarityCounts;
  mythicTotal: number;
  mythicUnique: number;
  seasons: RelicSeasonData[];
  [key: string]: unknown;
}

export interface SeasonData {
  matchStats: MatchStats;
  gear: GearStats;
  heroes: Record<string, HeroStats>;
  relics: {
    totalOpened: number;
    uniqueCollected: number;
    byRarity: RelicRarityCounts;
  };
  [key: string]: unknown;
}
