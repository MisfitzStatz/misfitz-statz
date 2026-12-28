/** Exact public player response returned in the API envelope's content field. */
export interface StatsResponse {
  player: PlayerData;
  matchstats: MatchStats;
  tracking: Record<string, unknown>;
  heroes: HeroData[];
  relics: RelicsStats;
  gears: GearStats;
  extra: ExtraStats;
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
  level: number;
  time: number;
  started: number;
  games: number;
  extracted: number;
  kills: number;
  teamUps: number;
  botsKilled: number;
  playerKilled: number;
  score: number;
  [key: string]: number;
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
  playersKilled: number;
  miniBossesKilled: number;
  worldBossesKilled: number;
  bountiesSurvived: number;
  bountiesClaimed: number;
  biggestExtraction: number;
  blueprintsExtracted: number;
  seasons: Record<string, SeasonData>;
  [key: string]: number | string | Record<string, SeasonData>;
}

export interface GearStats {
  total: number;
  blueprintsUnlocked: number;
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

export interface RelicsStats {
  totalOpened: number;
  collected: number;
  extracted: number;
  uniqueCollected: number;
  byRarity: RelicRarityCounts;
  uniqueByRarity: RelicRarityCounts;
  seasons: RelicSeason[];
  [key: string]: unknown;
}

export interface RelicSeason {
  season: string;
  seasonId: string;
  totalOpened: number;
  uniqueCollected: number;
  byRarity: RelicRarityCounts;
  uniqueByRarity: RelicRarityCounts;
}

export interface ExtraStats {
  loginStreak: number;
  bestLoginStreak: number;
  skins: number;
  banners: number;
  footsteps: number;
  sprays: number;
  hackedCodes: number;
  [key: string]: unknown;
}

/** Season keys and field casing match the API response exactly. */
export interface SeasonData {
  matchStats?: Partial<Omit<MatchStats, "seasons">>;
  gear?: Partial<GearStats>;
  heroes?: Record<string, Partial<HeroStats>>;
  relics?: Partial<RelicsStats>;
  [key: string]: unknown;
}
