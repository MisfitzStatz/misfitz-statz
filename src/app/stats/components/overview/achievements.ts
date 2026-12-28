import type { StatsResponse } from "../../types/stats";

export type AchievementColor = {
  background: string;
  border: string;
  text: string;
};

export type GameAchievementRequirement = {
  name: string;
  description: string;
  path:
    | "gears.byRarity.common"
    | "gears.byRarity.rare"
    | "gears.byRarity.epic"
    | "gears.byRarity.legendary"
    | "gears.byRarity.mythic"
    | "heroes.count"
    | "matchstats.relicsExtracted"
    | "relics.uniqueCollected"
    | "matchstats.time"
    | "matchstats.extracted"
    | "matchstats.deaths"
    | "matchstats.botsKilled"
    | "matchstats.teamUps"
    | "matchstats.currentExtractionStreak"
    | "matchstats.longestRun";
  value: number;
  unit?: "hours";
  /**
   * Achievement names replaced by this requirement once its value
   * is reached. The replacement achievement remains visible.
   */
  replaces?: string[];
};

export interface MisfitzStatzBadgeDefinition {
  id: string;
  name: string;
  description?: string;
  color: AchievementColor;
}

export interface MisfitzGameAchievementDefinition {
  id: string;
  level: number;
  color: AchievementColor;
  requirements: GameAchievementRequirement[];
}

/*
 * Farben aus der Badge LevelUp-Alpha Tabelle.
 */
export const LEVEL_COLORS: Record<number, AchievementColor> = {
  1: {
    background: "#377DBA",
    border: "#377DBA",
    text: "#FFFFFF",
  },
  2: {
    background: "#49A0EF",
    border: "#49A0EF",
    text: "#FFFFFF",
  },
  3: {
    background: "#51AF32",
    border: "#51AF32",
    text: "#FFFFFF",
  },
  4: {
    background: "#7DD34D",
    border: "#7DD34D",
    text: "#FFFFFF",
  },
  5: {
    background: "#FFF36A",
    border: "#FFF36A",
    text: "#111111",
  },
  6: {
    background: "#F8DB55",
    border: "#F8DB55",
    text: "#111111",
  },
  7: {
    background: "#F5B33D",
    border: "#F5B33D",
    text: "#111111",
  },
  8: {
    background: "#E9792C",
    border: "#E9792C",
    text: "#FFFFFF",
  },
  9: {
    background: "#ED6B58",
    border: "#ED6B58",
    text: "#FFFFFF",
  },
  10: {
    background: "#E98CC0",
    border: "#E98CC0",
    text: "#FFFFFF",
  },
};

/*
 * MisfitzStatz eigene Badges.
 */
export const MISFITZ_STATZ_BADGES: MisfitzStatzBadgeDefinition[] = [
  {
    id: "15MS07",
    name: "OFFICIAL",
    description: "An official Misfitz Statz or Antihero Studios Developer account",
    color: {
      background: "#D64545",
      border: "#D64545",
      text: "#FFFFFF",
    },
  },

  {
    id: "19MoMS",
    name: "Mod",
    description: "Moderator of Misfitz Statz",
    color: {
      background: "#8B5CF6",
      border: "#8B5CF6",
      text: "#FFFFFF",
    },
  },

  {
    id: "No24De",
    name: "Official Dev",
    description: "Official Developer",
    color: {
      background: "#3B82F6",
      border: "#3B82F6",
      text: "#FFFFFF",
    },
  },

  {
    id: "201stH",
    name: "1st hour",
    description: "One of first users joining MisfitzStatz",
    color: {
      background: "#F59E0B",
      border: "#F59E0B",
      text: "#111111",
    },
  },

  {
    id: "27Only",
    name: "Onlyfitz",
    description: "Checked out Onlyfitz - hidden page",
    color: {
      background: "#EC4899",
      border: "#EC4899",
      text: "#FFFFFF",
    },
  },

  {
    id: "Oc09CC",
    name: "CC",
    description:
      "Official content creator of Antihero Studios doing actively content",
    color: {
      background: "#22ca00",
      border: "#33fa01",
      text: "#FFFFFF",
    },
  },
  {
    id: "AHPA06",
    name: "PA Player",
    description: " pre-Alpha player",
    color: {
      background: "#14B8A6",
      border: "#14B8A6",
      text: "#FFFFFF",
    },
  },

  {
    id: "LPlay1",
    name: "Touch grass",
    description: "Player with most playtime on Misfitz Statz",
    color: {
      background: "#84CC16",
      border: "#84CC16",
      text: "#111111",
    },
  },

  {
    id: "LRel1",
    name: "Museum",
    description: "Extracted the highest amount of relics then anyone else",
    color: {
      background: "#A855F7",
      border: "#A855F7",
      text: "#FFFFFF",
    },
  },

  {
    id: "LDeat1",
    name: "Failure",
    description: "Got killed most times in Misfitz",
    color: {
      background: "#EF4444",
      border: "#EF4444",
      text: "#FFFFFF",
    },
  },

  {
    id: "LKill1",
    name: "Be aware",
    description: "Killed most players then anyone else",
    color: {
      background: "#F97316",
      border: "#F97316",
      text: "#FFFFFF",
    },
  },
];


export const MISFITZ_GAME_ACHIEVEMENTS: MisfitzGameAchievementDefinition[] = [
  {
    id: "LevelUp-1",
    level: 1,
    color: LEVEL_COLORS[1],
    requirements: [
      {
        name: "Common",
        description: "Collect 500 Common Gears.",
        path: "gears.byRarity.common",
        value: 500,
      },
      {
        name: "Rare",
        description: "Collect 500 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 500,
      },
      {
        name: "Epic",
        description: "Collect 500 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 500,
      },
      {
        name: "Legendary",
        description: "Collect 500 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 500,
      },
      {
        name: "Mythic",
        description: "Collect 100 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 100,
      },
      {
        name: "Misfit",
        description: "Unlock 1 Misfit.",
        path: "heroes.count",
        value: 1,
      },
      {
        name: "Relics Extracted",
        description: "Extract 500 Relics.",
        path: "matchstats.relicsExtracted",
        value: 500,
      },
      {
        name: "Unique Relics",
        description: "Collect 10 unique Relics.",
        path: "relics.uniqueCollected",
        value: 10,
      },
      {
        name: "Playtime",
        description: "Play for 2 hour.",
        path: "matchstats.time",
        value: 2,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 100 Extractions.",
        path: "matchstats.extracted",
        value: 100,
      },
      {
        name: "Deaths",
        description: "Die 10 times.",
        path: "matchstats.deaths",
        value: 10,
      },
      {
        name: "Bots Killed",
        description: "Kill 5,000 Bots.",
        path: "matchstats.botsKilled",
        value: 5000,
      },
      {
        name: "Team Ups",
        description: "Complete 100 Team Ups.",
        path: "matchstats.teamUps",
        value: 100,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 5.",
        path: "matchstats.currentExtractionStreak",
        value: 5,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 5 minutes.",
        path: "matchstats.longestRun",
        value: 5,
      },
    ],
  },

  {
    id: "LevelUp-2",
    level: 2,
    color: LEVEL_COLORS[2],
    requirements: [
      {
        name: "Common",
        description: "Collect 1,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 1000,
      },
      {
        name: "Rare",
        description: "Collect 1,000 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 1000,
      },
      {
        name: "Epic",
        description: "Collect 1,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 1000,
      },
      {
        name: "Legendary",
        description: "Collect 1,000 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 1000,
      },
      {
        name: "Mythic",
        description: "Collect 250 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 250,
      },
      {
        name: "Relics Extracted",
        description: "Extract 1,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 1000,
      },
      {
        name: "Unique Relics",
        description: "Collect 20 unique Relics.",
        path: "relics.uniqueCollected",
        value: 20,
      },
      {
        name: "Playtime",
        description: "Play for 48 hours.",
        path: "matchstats.time",
        value: 48,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 250 Extractions.",
        path: "matchstats.extracted",
        value: 250,
      },
      {
        name: "Deaths",
        description: "Die 25 times.",
        path: "matchstats.deaths",
        value: 25,
      },
      {
        name: "Bots Killed",
        description: "Kill 10,000 Bots.",
        path: "matchstats.botsKilled",
        value: 10000,
      },
      {
        name: "Team Ups",
        description: "Complete 250 Team Ups.",
        path: "matchstats.teamUps",
        value: 250,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 10.",
        path: "matchstats.currentExtractionStreak",
        value: 10,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 10 minutes.",
        path: "matchstats.longestRun",
        value: 10,
      },
    ],
  },

  {
    id: "LevelUp-3",
    level: 3,
    color: LEVEL_COLORS[3],
    requirements: [
      {
        name: "Common",
        description: "Collect 2,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 2000,
      },
      {
        name: "Rare",
        description: "Collect 2,500 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 2500,
      },
      {
        name: "Epic",
        description: "Collect 1,500 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 1500,
      },
      {
        name: "Legendary",
        description: "Collect 1,500 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 1500,
      },
      {
        name: "Mythic",
        description: "Collect 500 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 500,
      },
      {
        name: "Misfit",
        description: "Unlock 2 Misfits.",
        path: "heroes.count",
        value: 2,
      },
      {
        name: "Relics Extracted",
        description: "Extract 2,500 Relics.",
        path: "matchstats.relicsExtracted",
        value: 2500,
      },
      {
        name: "Unique Relics",
        description: "Collect 30 unique Relics.",
        path: "relics.uniqueCollected",
        value: 30,
      },
      {
        name: "Playtime",
        description: "Play for 96 hours.",
        path: "matchstats.time",
        value: 96,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 500 Extractions.",
        path: "matchstats.extracted",
        value: 500,
      },
      {
        name: "Deaths",
        description: "Die 50 times.",
        path: "matchstats.deaths",
        value: 50,
      },
      {
        name: "Bots Killed",
        description: "Kill 20,000 Bots.",
        path: "matchstats.botsKilled",
        value: 20000,
      },
      {
        name: "Team Ups",
        description: "Complete 500 Team Ups.",
        path: "matchstats.teamUps",
        value: 500,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 15.",
        path: "matchstats.currentExtractionStreak",
        value: 15,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 20 minutes.",
        path: "matchstats.longestRun",
        value: 20,
      },
    ],
  },

  {
    id: "LevelUp-4",
    level: 4,
    color: LEVEL_COLORS[4],
    requirements: [
      {
        name: "Common",
        description: "Collect 3,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 3000,
      },
      {
        name: "Rare",
        description: "Collect 4,000 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 4000,
      },
      {
        name: "Epic",
        description: "Collect 2,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 2000,
      },
      {
        name: "Legendary",
        description: "Collect 2,000 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 2000,
      },
      {
        name: "Mythic",
        description: "Collect 750 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 750,
      },
      {
        name: "Relics Extracted",
        description: "Extract 5,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 5000,
      },
      {
        name: "Unique Relics",
        description: "Collect 40 unique Relics.",
        path: "relics.uniqueCollected",
        value: 40,
      },
      {
        name: "Playtime",
        description: "Play for 144 hours.",
        path: "matchstats.time",
        value: 144,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 750 Extractions.",
        path: "matchstats.extracted",
        value: 750,
      },
      {
        name: "Deaths",
        description: "Die 75 times.",
        path: "matchstats.deaths",
        value: 75,
      },
      {
        name: "Bots Killed",
        description: "Kill 30,000 Bots.",
        path: "matchstats.botsKilled",
        value: 30000,
      },
      {
        name: "Team Ups",
        description: "Complete 750 Team Ups.",
        path: "matchstats.teamUps",
        value: 750,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 20.",
        path: "matchstats.currentExtractionStreak",
        value: 20,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 45 minutes.",
        path: "matchstats.longestRun",
        value: 45,
      },
    ],
  },

  {
    id: "LevelUp-5",
    level: 5,
    color: LEVEL_COLORS[5],
    requirements: [
      {
        name: "Common",
        description: "Collect 4,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 4000,
      },
      {
        name: "Rare",
        description: "Collect 5,500 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 5500,
      },
      {
        name: "Epic",
        description: "Collect 3,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 3000,
      },
      {
        name: "Legendary",
        description: "Collect 2,500 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 2500,
      },
      {
        name: "Mythic",
        description: "Collect 1,000 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 1000,
      },
      {
        name: "Misfit",
        description: "Unlock 3 Misfits.",
        path: "heroes.count",
        value: 3,
      },
      {
        name: "Relics Extracted",
        description: "Extract 7,500 Relics.",
        path: "matchstats.relicsExtracted",
        value: 7500,
      },
      {
        name: "Unique Relics",
        description: "Collect 50 unique Relics.",
        path: "relics.uniqueCollected",
        value: 50,
      },
      {
        name: "Playtime",
        description: "Play for 200 hours.",
        path: "matchstats.time",
        value: 200,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 1,000 Extractions.",
        path: "matchstats.extracted",
        value: 1000,
      },
      {
        name: "Deaths",
        description: "Die 100 times.",
        path: "matchstats.deaths",
        value: 100,
      },
      {
        name: "Bots Killed",
        description: "Kill 40,000 Bots.",
        path: "matchstats.botsKilled",
        value: 40000,
      },
      {
        name: "Team Ups",
        description: "Complete 1,000 Team Ups.",
        path: "matchstats.teamUps",
        value: 1000,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 25.",
        path: "matchstats.currentExtractionStreak",
        value: 25,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run an hour.",
        path: "matchstats.longestRun",
        value: 60,
      },
    ],
  },

  {
    id: "LevelUp-6",
    level: 6,
    color: LEVEL_COLORS[6],
    requirements: [
      {
        name: "Common",
        description: "Collect 5,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 5000,
      },
      {
        name: "Rare",
        description: "Collect 7,000 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 7000,
      },
      {
        name: "Epic",
        description: "Collect 4,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 4000,
      },
      {
        name: "Legendary",
        description: "Collect 3,000 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 3000,
      },
      {
        name: "Mythic",
        description: "Collect 1,500 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 1500,
      },
      {
        name: "Relics Extracted",
        description: "Extract 10,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 10000,
      },
      {
        name: "Unique Relics",
        description: "Collect 60 unique Relics.",
        path: "relics.uniqueCollected",
        value: 60,
      },
      {
        name: "Playtime",
        description: "Play for 250 hours.",
        path: "matchstats.time",
        value: 250,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 1,500 Extractions.",
        path: "matchstats.extracted",
        value: 1500,
      },
      {
        name: "Deaths",
        description: "Die 125 times.",
        path: "matchstats.deaths",
        value: 125,
      },
      {
        name: "Bots Killed",
        description: "Kill 50,000 Bots.",
        path: "matchstats.botsKilled",
        value: 50000,
      },
      {
        name: "Team Ups",
        description: "Complete 1,250 Team Ups.",
        path: "matchstats.teamUps",
        value: 1250,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 30.",
        path: "matchstats.currentExtractionStreak",
        value: 30,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 80 minutes.",
        path: "matchstats.longestRun",
        value: 80,
      },
    ],
  },

  {
    id: "LevelUp-7",
    level: 7,
    color: LEVEL_COLORS[7],
    requirements: [
      {
        name: "Common",
        description: "Collect 7,500 Common Gears.",
        path: "gears.byRarity.common",
        value: 7500,
      },
      {
        name: "Rare",
        description: "Collect 8,500 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 8500,
      },
      {
        name: "Epic",
        description: "Collect 5,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 5000,
      },
      {
        name: "Legendary",
        description: "Collect 4,000 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 4000,
      },
      {
        name: "Mythic",
        description: "Collect 2,000 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 2000,
      },
      {
        name: "Misfit",
        description: "Unlock 4 Misfits.",
        path: "heroes.count",
        value: 4,
      },
      {
        name: "Relics Extracted",
        description: "Extract 20,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 20000,
      },
      {
        name: "Unique Relics",
        description: "Collect 80 unique Relics.",
        path: "relics.uniqueCollected",
        value: 80,
      },
      {
        name: "Playtime",
        description: "Play for 300 hours.",
        path: "matchstats.time",
        value: 300,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 2,000 Extractions.",
        path: "matchstats.extracted",
        value: 2000,
      },
      {
        name: "Deaths",
        description: "Hunted - Die 150 times.",
        path: "matchstats.deaths",
        value: 150,
      },
      {
        name: "Bots Killed",
        description: "Kill 60,000 Bots.",
        path: "matchstats.botsKilled",
        value: 60000,
      },
      {
        name: "Team Ups",
        description: "Complete 1,500 Team Ups.",
        path: "matchstats.teamUps",
        value: 1500,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 35.",
        path: "matchstats.currentExtractionStreak",
        value: 35,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 100 minutes.",
        path: "matchstats.longestRun",
        value: 100,
      },
    ],
  },

  {
    id: "LevelUp-8",
    level: 8,
    color: LEVEL_COLORS[8],
    requirements: [
      {
        name: "Common",
        description: "Collect 10,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 10000,
      },
      {
        name: "Rare",
        description: "Collect 10,000 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 10000,
      },
      {
        name: "Epic",
        description: "Collect 6,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 6000,
      },
      {
        name: "Legendary",
        description: "Collect 5,000 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 5000,
      },
      {
        name: "Mythic",
        description: "Collect 2,500 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 2500,
      },
      {
        name: "Misfit",
        description: "Unlock 5 Misfits.",
        path: "heroes.count",
        value: 5,
      },
      {
        name: "Relics Extracted",
        description: "Extract 30,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 30000,
      },
      {
        name: "Unique Relics",
        description: "Collect 100 unique Relics.",
        path: "relics.uniqueCollected",
        value: 100,
      },
      {
        name: "Playtime",
        description: "Play for 350 hours.",
        path: "matchstats.time",
        value: 350,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 2,500 Extractions.",
        path: "matchstats.extracted",
        value: 2500,
      },
      {
        name: "Deaths",
        description: "Die 175 times.",
        path: "matchstats.deaths",
        value: 175,
      },
      {
        name: "Bots Killed",
        description: "Kill 70,000 Bots.",
        path: "matchstats.botsKilled",
        value: 70000,
      },
      {
        name: "Team Ups",
        description: "Complete 1,750 Team Ups.",
        path: "matchstats.teamUps",
        value: 1750,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 40.",
        path: "matchstats.currentExtractionStreak",
        value: 40,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 2 hours.",
        path: "matchstats.longestRun",
        value: 120,
      },
    ],
  },

  {
    id: "LevelUp-9",
    level: 9,
    color: LEVEL_COLORS[9],
    requirements: [
      {
        name: "Common",
        description: "Collect 12,500 Common Gears.",
        path: "gears.byRarity.common",
        value: 12500,
      },
      {
        name: "Rare",
        description: "Collect 12,500 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 12500,
      },
      {
        name: "Epic",
        description: "Collect 7,500 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 7500,
      },
      {
        name: "Legendary",
        description: "Collect 6,000 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 6000,
      },
      {
        name: "Mythic",
        description: "Collect 4,000 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 4000,
      },
      {
        name: "Misfit",
        description: "Unlock 6 Misfits.",
        path: "heroes.count",
        value: 6,
      },
      {
        name: "Relics Extracted",
        description: "Extract 40,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 40000,
      },
      {
        name: "Unique Relics",
        description: "Collect 120 unique Relics.",
        path: "relics.uniqueCollected",
        value: 120,
      },
      {
        name: "Playtime",
        description: "Play for 400 hours.",
        path: "matchstats.time",
        value: 400,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 4,000 Extractions.",
        path: "matchstats.extracted",
        value: 4000,
      },
      {
        name: "Deaths",
        description: "Die 200 times.",
        path: "matchstats.deaths",
        value: 200,
      },
      {
        name: "Bots Killed",
        description: "Kill 80,000 Bots.",
        path: "matchstats.botsKilled",
        value: 80000,
      },
      {
        name: "Team Ups",
        description: "Complete 2,000 Team Ups.",
        path: "matchstats.teamUps",
        value: 2000,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 45.",
        path: "matchstats.currentExtractionStreak",
        value: 45,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 150 minutes.",
        path: "matchstats.longestRun",
        value: 150,
      },
    ],
  },

  {
    id: "LevelUp-10",
    level: 10,
    color: LEVEL_COLORS[10],
    requirements: [
      {
        name: "Common",
        description: "Collect 15,000 Common Gears.",
        path: "gears.byRarity.common",
        value: 15000,
      },
      {
        name: "Rare",
        description: "Collect 15,000 Rare Gears.",
        path: "gears.byRarity.rare",
        value: 15000,
      },
      {
        name: "Epic",
        description: "Collect 10,000 Epic Gears.",
        path: "gears.byRarity.epic",
        value: 10000,
      },
      {
        name: "Legendary",
        description: "Collect 7,500 Legendary Gears.",
        path: "gears.byRarity.legendary",
        value: 7500,
      },
      {
        name: "Mythic",
        description: "Collect 5,000 Mythic Gears.",
        path: "gears.byRarity.mythic",
        value: 5000,
      },
      {
        name: "Misfit",
        description: "Unlock all 7 Misfits.",
        path: "heroes.count",
        value: 7,
      },
      {
        name: "Relics Extracted",
        description: "Extract 50,000 Relics.",
        path: "matchstats.relicsExtracted",
        value: 50000,
      },
      {
        name: "Unique Relics",
        description: "Collect 150 unique Relics.",
        path: "relics.uniqueCollected",
        value: 150,
      },
      {
        name: "addicted",
        description: "Addicted - Play for 480 hours.",
        path: "matchstats.time",
        value: 480,
        unit: "hours",
        replaces: ["Playtime"],
      },
      {
        name: "Extractions",
        description: "Complete 5,000 Extractions.",
        path: "matchstats.extracted",
        value: 5000,
      },
      {
        name: "raaaawww",
        description: "raaaawww - Die 250 times.",
        path: "matchstats.deaths",
        value: 250,
        replaces: ["Deaths"],
      },
      {
        name: "Bot",
        description: "Bot - Kill 100,000 Bots.",
        path: "matchstats.botsKilled",
        value: 100000,
        replaces: ["Bots Killed"],
      },
      {
        name: "Teamer",
        description: "Teamer - Complete 2,500 Team Ups.",
        path: "matchstats.teamUps",
        value: 2500,
        replaces: ["Team Ups"],
      },
      {
        name: "Invincible",
        description: "Invincible - Reach an Extraction Streak of 50.",
        path: "matchstats.currentExtractionStreak",
        value: 50,
        replaces: ["Extraction Streak"],
      },
      {
        name: "Bushcamper",
        description: "One with the bushes - Reach the in-game cap of 3 hours.",
        path: "matchstats.longestRun",
        value: 180,
        replaces: ["Longest Run"],
      },
    ],
  },
];

export function getMisfitzStatzBadge(
  badgeId: string
): MisfitzStatzBadgeDefinition | undefined {
  return MISFITZ_STATZ_BADGES.find(
    (badge) => badge.id === badgeId
  );
}

export function getMisfitzGameAchievement(
  level: number
): MisfitzGameAchievementDefinition | undefined {
  return MISFITZ_GAME_ACHIEVEMENTS.find(
    (achievement) => achievement.level === level
  );
}

export interface GameAchievementDisplayItem {
  id: string;
  name: string;
  level: number;
  color: AchievementColor;
  description: string;
  requiredValue: number;
  currentValue: number;
  unit?: "hours";
}

function getCurrentValue(
  data: StatsResponse,
  requirement: GameAchievementRequirement
): number {
  switch (requirement.path) {
    case "gears.byRarity.common": return data.gears.byRarity.common ?? 0;
    case "gears.byRarity.rare": return data.gears.byRarity.rare ?? 0;
    case "gears.byRarity.epic": return data.gears.byRarity.epic ?? 0;
    case "gears.byRarity.legendary": return data.gears.byRarity.legendary ?? 0;
    case "gears.byRarity.mythic": return data.gears.byRarity.mythic ?? 0;
    case "heroes.count": return data.heroes.length;
    case "matchstats.relicsExtracted": return data.matchstats.relicsExtracted;
    case "relics.uniqueCollected": return data.relics.uniqueCollected;
    case "matchstats.time": return data.matchstats.time / 60;
    case "matchstats.extracted": return data.matchstats.extracted;
    case "matchstats.deaths": return data.matchstats.deaths;
    case "matchstats.botsKilled": return data.matchstats.botsKilled;
    case "matchstats.teamUps": return data.matchstats.teamUps;
    case "matchstats.currentExtractionStreak": return data.matchstats.currentExtractionStreak;
    case "matchstats.longestRun": return data.matchstats.longestRun;
    default: return 0;
  }
}

export function calculateGameAchievements(
  data: StatsResponse
): GameAchievementDisplayItem[] {
  const achievements: GameAchievementDisplayItem[] = [];
  const highestByAchievement = new Map<
    string,
    GameAchievementDisplayItem
  >();

  // Determine which older achievement names are replaced by a
  // reached max-level achievement. Keep the replacement itself visible.
  const replacedNames = new Set<string>();

  for (const definition of MISFITZ_GAME_ACHIEVEMENTS) {
    for (const requirement of definition.requirements) {
      const currentValue = getCurrentValue(data, requirement);

      if (
        requirement.replaces &&
        Number.isFinite(currentValue) &&
        currentValue >= requirement.value
      ) {
        for (const replacedName of requirement.replaces) {
          replacedNames.add(replacedName);
        }
      }
    }
  }

  for (const definition of MISFITZ_GAME_ACHIEVEMENTS) {
    for (const requirement of definition.requirements) {
      if (replacedNames.has(requirement.name)) {
        continue;
      }

      const currentValue = getCurrentValue(data, requirement);

      if (!Number.isFinite(currentValue)) {
        continue;
      }

      if (currentValue < requirement.value) {
        continue;
      }

      const existing = highestByAchievement.get(requirement.name);

      if (!existing || definition.level > existing.level) {
        highestByAchievement.set(requirement.name, {
          id: `${definition.id}-${requirement.name}`,
          name: requirement.name,
          level: definition.level,
          color: definition.color,
          description: requirement.description,
          requiredValue: requirement.value,
          currentValue,
          unit: requirement.unit,
        });
      }
    }
  }

  achievements.push(...highestByAchievement.values());

  /*
   * Höchstes Level zuerst.
   * Bei gleichem Level alphabetisch nach Achievement-Name.
   */
  achievements.sort((a, b) => {
    if (b.level !== a.level) {
      return b.level - a.level;
    }

    return a.name.localeCompare(b.name);
  });

  return achievements;
}

// Backwards-compatible aliases for existing imports.
export type MisfitzStatzAchievementDefinition = MisfitzStatzBadgeDefinition;
export const MISFITZ_STATZ_ACHIEVEMENTS = MISFITZ_STATZ_BADGES;
export const getMisfitzStatzAchievement = getMisfitzStatzBadge;
