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
    | "gear.byRarity.common"
    | "gear.byRarity.rare"
    | "gear.byRarity.epic"
    | "gear.byRarity.legendary"
    | "gear.byRarity.mythic"
    | "heroes.count"
    | "matchStats.relicsExtracted"
    | "relics.uniqueCollected"
    | "matchStats.time"
    | "matchStats.extracted"
    | "matchStats.deaths"
    | "matchStats.botsKilled"
    | "matchStats.teamUps"
    | "matchStats.currentExtractionStreak"
    | "matchStats.longestRun";
  value: number;
  unit?: "hours";
  /**
   * Achievement names replaced by this requirement once its value
   * is reached. The replacement achievement remains visible.
   */
  replaces?: string[];
};

export interface MisfitzStatzAchievementDefinition {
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
 * MisfitzStatz eigene Achievements.
 */
export const MISFITZ_STATZ_ACHIEVEMENTS: MisfitzStatzAchievementDefinition[] = [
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
    description: "Official Developer of Antihero Studios",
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
        description: "Collect 50 Common Gears.",
        path: "gear.byRarity.common",
        value: 50,
      },
      {
        name: "Rare",
        description: "Collect 50 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 50,
      },
      {
        name: "Epic",
        description: "Collect 50 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 50,
      },
      {
        name: "Legendary",
        description: "Collect 50 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 50,
      },
      {
        name: "Mythic",
        description: "Collect 10 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 10,
      },
      {
        name: "Misfit",
        description: "Unlock 1 Misfit.",
        path: "heroes.count",
        value: 1,
      },
      {
        name: "Relics Extracted",
        description: "Extract 50 Relics.",
        path: "matchStats.relicsExtracted",
        value: 50,
      },
      {
        name: "Unique Relics",
        description: "Collect 5 unique Relics.",
        path: "relics.uniqueCollected",
        value: 5,
      },
      {
        name: "Playtime",
        description: "Play for 1 hour.",
        path: "matchStats.time",
        value: 1,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 10 Extractions.",
        path: "matchStats.extracted",
        value: 10,
      },
      {
        name: "Deaths",
        description: "Die 10 times.",
        path: "matchStats.deaths",
        value: 10,
      },
      {
        name: "Bots Killed",
        description: "Kill 500 Bots.",
        path: "matchStats.botsKilled",
        value: 500,
      },
      {
        name: "Team Ups",
        description: "Complete 10 Team Ups.",
        path: "matchStats.teamUps",
        value: 10,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 5.",
        path: "matchStats.currentExtractionStreak",
        value: 5,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 5 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 100 Common Gears.",
        path: "gear.byRarity.common",
        value: 100,
      },
      {
        name: "Rare",
        description: "Collect 100 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 100,
      },
      {
        name: "Epic",
        description: "Collect 100 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 100,
      },
      {
        name: "Legendary",
        description: "Collect 100 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 100,
      },
      {
        name: "Mythic",
        description: "Collect 25 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 25,
      },
      {
        name: "Relics Extracted",
        description: "Extract 100 Relics.",
        path: "matchStats.relicsExtracted",
        value: 100,
      },
      {
        name: "Unique Relics",
        description: "Collect 10 unique Relics.",
        path: "relics.uniqueCollected",
        value: 10,
      },
      {
        name: "Playtime",
        description: "Play for 24 hours.",
        path: "matchStats.time",
        value: 24,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 25 Extractions.",
        path: "matchStats.extracted",
        value: 25,
      },
      {
        name: "Deaths",
        description: "Die 25 times.",
        path: "matchStats.deaths",
        value: 25,
      },
      {
        name: "Bots Killed",
        description: "Kill 1,000 Bots.",
        path: "matchStats.botsKilled",
        value: 1000,
      },
      {
        name: "Team Ups",
        description: "Complete 25 Team Ups.",
        path: "matchStats.teamUps",
        value: 25,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 10.",
        path: "matchStats.currentExtractionStreak",
        value: 10,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 10 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 200 Common Gears.",
        path: "gear.byRarity.common",
        value: 200,
      },
      {
        name: "Rare",
        description: "Collect 250 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 250,
      },
      {
        name: "Epic",
        description: "Collect 150 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 150,
      },
      {
        name: "Legendary",
        description: "Collect 150 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 150,
      },
      {
        name: "Mythic",
        description: "Collect 50 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 50,
      },
      {
        name: "Misfit",
        description: "Unlock 2 Misfits.",
        path: "heroes.count",
        value: 2,
      },
      {
        name: "Relics Extracted",
        description: "Extract 250 Relics.",
        path: "matchStats.relicsExtracted",
        value: 250,
      },
      {
        name: "Unique Relics",
        description: "Collect 15 unique Relics.",
        path: "relics.uniqueCollected",
        value: 15,
      },
      {
        name: "Playtime",
        description: "Play for 48 hours.",
        path: "matchStats.time",
        value: 48,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 50 Extractions.",
        path: "matchStats.extracted",
        value: 50,
      },
      {
        name: "Deaths",
        description: "Die 50 times.",
        path: "matchStats.deaths",
        value: 50,
      },
      {
        name: "Bots Killed",
        description: "Kill 2,000 Bots.",
        path: "matchStats.botsKilled",
        value: 2000,
      },
      {
        name: "Team Ups",
        description: "Complete 50 Team Ups.",
        path: "matchStats.teamUps",
        value: 50,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 15.",
        path: "matchStats.currentExtractionStreak",
        value: 15,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 20 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 300 Common Gears.",
        path: "gear.byRarity.common",
        value: 300,
      },
      {
        name: "Rare",
        description: "Collect 400 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 400,
      },
      {
        name: "Epic",
        description: "Collect 200 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 200,
      },
      {
        name: "Legendary",
        description: "Collect 200 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 200,
      },
      {
        name: "Mythic",
        description: "Collect 75 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 75,
      },
      {
        name: "Relics Extracted",
        description: "Extract 500 Relics.",
        path: "matchStats.relicsExtracted",
        value: 500,
      },
      {
        name: "Unique Relics",
        description: "Collect 20 unique Relics.",
        path: "relics.uniqueCollected",
        value: 20,
      },
      {
        name: "Playtime",
        description: "Play for 72 hours.",
        path: "matchStats.time",
        value: 72,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 75 Extractions.",
        path: "matchStats.extracted",
        value: 75,
      },
      {
        name: "Deaths",
        description: "Die 75 times.",
        path: "matchStats.deaths",
        value: 75,
      },
      {
        name: "Bots Killed",
        description: "Kill 3,000 Bots.",
        path: "matchStats.botsKilled",
        value: 3000,
      },
      {
        name: "Team Ups",
        description: "Complete 75 Team Ups.",
        path: "matchStats.teamUps",
        value: 75,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 20.",
        path: "matchStats.currentExtractionStreak",
        value: 20,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 45 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 400 Common Gears.",
        path: "gear.byRarity.common",
        value: 400,
      },
      {
        name: "Rare",
        description: "Collect 550 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 550,
      },
      {
        name: "Epic",
        description: "Collect 300 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 300,
      },
      {
        name: "Legendary",
        description: "Collect 250 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 250,
      },
      {
        name: "Mythic",
        description: "Collect 100 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 100,
      },
      {
        name: "Misfit",
        description: "Unlock 3 Misfits.",
        path: "heroes.count",
        value: 3,
      },
      {
        name: "Relics Extracted",
        description: "Extract 750 Relics.",
        path: "matchStats.relicsExtracted",
        value: 750,
      },
      {
        name: "Unique Relics",
        description: "Collect 25 unique Relics.",
        path: "relics.uniqueCollected",
        value: 25,
      },
      {
        name: "Playtime",
        description: "Play for 100 hours.",
        path: "matchStats.time",
        value: 100,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 100 Extractions.",
        path: "matchStats.extracted",
        value: 100,
      },
      {
        name: "Deaths",
        description: "Die 100 times.",
        path: "matchStats.deaths",
        value: 100,
      },
      {
        name: "Bots Killed",
        description: "Kill 4,000 Bots.",
        path: "matchStats.botsKilled",
        value: 4000,
      },
      {
        name: "Team Ups",
        description: "Complete 100 Team Ups.",
        path: "matchStats.teamUps",
        value: 100,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 25.",
        path: "matchStats.currentExtractionStreak",
        value: 25,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run an hour.",
        path: "matchStats.longestRun",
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
        description: "Collect 500 Common Gears.",
        path: "gear.byRarity.common",
        value: 500,
      },
      {
        name: "Rare",
        description: "Collect 700 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 700,
      },
      {
        name: "Epic",
        description: "Collect 400 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 400,
      },
      {
        name: "Legendary",
        description: "Collect 300 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 300,
      },
      {
        name: "Mythic",
        description: "Collect 150 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 150,
      },
      {
        name: "Relics Extracted",
        description: "Extract 1,000 Relics.",
        path: "matchStats.relicsExtracted",
        value: 1000,
      },
      {
        name: "Unique Relics",
        description: "Collect 30 unique Relics.",
        path: "relics.uniqueCollected",
        value: 30,
      },
      {
        name: "Playtime",
        description: "Play for 125 hours.",
        path: "matchStats.time",
        value: 125,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 150 Extractions.",
        path: "matchStats.extracted",
        value: 150,
      },
      {
        name: "Deaths",
        description: "Die 125 times.",
        path: "matchStats.deaths",
        value: 125,
      },
      {
        name: "Bots Killed",
        description: "Kill 5,000 Bots.",
        path: "matchStats.botsKilled",
        value: 5000,
      },
      {
        name: "Team Ups",
        description: "Complete 125 Team Ups.",
        path: "matchStats.teamUps",
        value: 125,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 30.",
        path: "matchStats.currentExtractionStreak",
        value: 30,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 80 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 750 Common Gears.",
        path: "gear.byRarity.common",
        value: 750,
      },
      {
        name: "Rare",
        description: "Collect 850 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 850,
      },
      {
        name: "Epic",
        description: "Collect 500 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 500,
      },
      {
        name: "Legendary",
        description: "Collect 400 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 400,
      },
      {
        name: "Mythic",
        description: "Collect 200 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 200,
      },
      {
        name: "Misfit",
        description: "Unlock 4 Misfits.",
        path: "heroes.count",
        value: 4,
      },
      {
        name: "Relics Extracted",
        description: "Extract 2,000 Relics.",
        path: "matchStats.relicsExtracted",
        value: 2000,
      },
      {
        name: "Unique Relics",
        description: "Collect 40 unique Relics.",
        path: "relics.uniqueCollected",
        value: 40,
      },
      {
        name: "Playtime",
        description: "Play for 150 hours.",
        path: "matchStats.time",
        value: 150,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 200 Extractions.",
        path: "matchStats.extracted",
        value: 200,
      },
      {
        name: "Deaths",
        description: "Hunted - Die 150 times.",
        path: "matchStats.deaths",
        value: 150,
      },
      {
        name: "Bots Killed",
        description: "Kill 6,000 Bots.",
        path: "matchStats.botsKilled",
        value: 6000,
      },
      {
        name: "Team Ups",
        description: "Complete 150 Team Ups.",
        path: "matchStats.teamUps",
        value: 150,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 35.",
        path: "matchStats.currentExtractionStreak",
        value: 35,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 100 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 1,000 Common Gears.",
        path: "gear.byRarity.common",
        value: 1000,
      },
      {
        name: "Rare",
        description: "Collect 1,000 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 1000,
      },
      {
        name: "Epic",
        description: "Collect 600 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 600,
      },
      {
        name: "Legendary",
        description: "Collect 500 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 500,
      },
      {
        name: "Mythic",
        description: "Collect 250 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 250,
      },
      {
        name: "Misfit",
        description: "Unlock 5 Misfits.",
        path: "heroes.count",
        value: 5,
      },
      {
        name: "Relics Extracted",
        description: "Extract 3,000 Relics.",
        path: "matchStats.relicsExtracted",
        value: 3000,
      },
      {
        name: "Unique Relics",
        description: "Collect 50 unique Relics.",
        path: "relics.uniqueCollected",
        value: 50,
      },
      {
        name: "Playtime",
        description: "Play for 175 hours.",
        path: "matchStats.time",
        value: 175,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 250 Extractions.",
        path: "matchStats.extracted",
        value: 250,
      },
      {
        name: "Deaths",
        description: "Die 175 times.",
        path: "matchStats.deaths",
        value: 175,
      },
      {
        name: "Bots Killed",
        description: "Kill 7,000 Bots.",
        path: "matchStats.botsKilled",
        value: 7000,
      },
      {
        name: "Team Ups",
        description: "Complete 175 Team Ups.",
        path: "matchStats.teamUps",
        value: 175,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 40.",
        path: "matchStats.currentExtractionStreak",
        value: 40,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 2 hours.",
        path: "matchStats.longestRun",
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
        description: "Collect 1,250 Common Gears.",
        path: "gear.byRarity.common",
        value: 1250,
      },
      {
        name: "Rare",
        description: "Collect 1,250 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 1250,
      },
      {
        name: "Epic",
        description: "Collect 750 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 750,
      },
      {
        name: "Legendary",
        description: "Collect 600 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 600,
      },
      {
        name: "Mythic",
        description: "Collect 400 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 400,
      },
      {
        name: "Misfit",
        description: "Unlock 6 Misfits.",
        path: "heroes.count",
        value: 6,
      },
      {
        name: "Relics Extracted",
        description: "Extract 4,000 Relics.",
        path: "matchStats.relicsExtracted",
        value: 4000,
      },
      {
        name: "Unique Relics",
        description: "Collect 60 unique Relics.",
        path: "relics.uniqueCollected",
        value: 60,
      },
      {
        name: "Playtime",
        description: "Play for 200 hours.",
        path: "matchStats.time",
        value: 200,
        unit: "hours",
      },
      {
        name: "Extractions",
        description: "Complete 400 Extractions.",
        path: "matchStats.extracted",
        value: 400,
      },
      {
        name: "Deaths",
        description: "Die 200 times.",
        path: "matchStats.deaths",
        value: 200,
      },
      {
        name: "Bots Killed",
        description: "Kill 8,000 Bots.",
        path: "matchStats.botsKilled",
        value: 8000,
      },
      {
        name: "Team Ups",
        description: "Complete 200 Team Ups.",
        path: "matchStats.teamUps",
        value: 200,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 45.",
        path: "matchStats.currentExtractionStreak",
        value: 45,
      },
      {
        name: "Longest Run",
        description: "Reach a Longest Run of 150 minutes.",
        path: "matchStats.longestRun",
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
        description: "Collect 1,500 Common Gears.",
        path: "gear.byRarity.common",
        value: 1500,
      },
      {
        name: "Rare",
        description: "Collect 1,500 Rare Gears.",
        path: "gear.byRarity.rare",
        value: 1500,
      },
      {
        name: "Epic",
        description: "Collect 1,000 Epic Gears.",
        path: "gear.byRarity.epic",
        value: 1000,
      },
      {
        name: "Legendary",
        description: "Collect 750 Legendary Gears.",
        path: "gear.byRarity.legendary",
        value: 750,
      },
      {
        name: "Mythic",
        description: "Collect 500 Mythic Gears.",
        path: "gear.byRarity.mythic",
        value: 500,
      },
      {
        name: "Misfit",
        description: "Unlock all 7 Misfits.",
        path: "heroes.count",
        value: 7,
      },
      {
        name: "Relics Extracted",
        description: "Extract 5,000 Relics.",
        path: "matchStats.relicsExtracted",
        value: 5000,
      },
      {
        name: "Unique Relics",
        description: "Collect 75 unique Relics.",
        path: "relics.uniqueCollected",
        value: 75,
      },
      {
        name: "Unemployed",
        description: "Professionally Unemployed - Play for 240 hours.",
        path: "matchStats.time",
        value: 240,
        unit: "hours",
        replaces: ["Playtime"],
      },
      {
        name: "Extractions",
        description: "Complete 500 Extractions.",
        path: "matchStats.extracted",
        value: 500,
      },
      {
        name: "Deaths",
        description: "Die 250 times.",
        path: "matchStats.deaths",
        value: 250,
      },
      {
        name: "Bots Killed",
        description: "Kill 10,000 Bots.",
        path: "matchStats.botsKilled",
        value: 10000,
      },
      {
        name: "Team Ups",
        description: "Complete 250 Team Ups.",
        path: "matchStats.teamUps",
        value: 250,
      },
      {
        name: "Extraction Streak",
        description: "Reach an Extraction Streak of 50.",
        path: "matchStats.currentExtractionStreak",
        value: 50,
      },
      {
        name: "Bushcamper",
        description: "One with the bushes - Reach the in-game cap of 3 hours.",
        path: "matchStats.longestRun",
        value: 180,
        replaces: ["Longest Run"],
      },
    ],
  },
];

export function getMisfitzStatzAchievement(
  badgeId: string
): MisfitzStatzAchievementDefinition | undefined {
  return MISFITZ_STATZ_ACHIEVEMENTS.find(
    (achievement) => achievement.id === badgeId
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
    case "gear.byRarity.common": return data.gear.byRarity.common ?? 0;
    case "gear.byRarity.rare": return data.gear.byRarity.rare ?? 0;
    case "gear.byRarity.epic": return data.gear.byRarity.epic ?? 0;
    case "gear.byRarity.legendary": return data.gear.byRarity.legendary ?? 0;
    case "gear.byRarity.mythic": return data.gear.byRarity.mythic ?? 0;
    case "heroes.count": return data.heroes.length;
    case "matchStats.relicsExtracted": return data.matchStats.relicsExtracted;
    case "relics.uniqueCollected": return data.relics.uniqueCollected;
    case "matchStats.time": return data.matchStats.time / 60;
    case "matchStats.extracted": return data.matchStats.extracted;
    case "matchStats.deaths": return data.matchStats.deaths;
    case "matchStats.botsKilled": return data.matchStats.botsKilled;
    case "matchStats.teamUps": return data.matchStats.teamUps;
    case "matchStats.currentExtractionStreak": return data.matchStats.currentExtractionStreak;
    case "matchStats.longestRun": return data.matchStats.longestRun;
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