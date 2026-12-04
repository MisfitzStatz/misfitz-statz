/**
 * MisfitzStatz badge definitions.
 * Copied from stats/components/overview/achievements.ts so the leaderboard
 * uses the same IDs, names, descriptions and colors.
 */

export interface AchievementColor {
  background: string;
  border: string;
  text: string;
}

export interface MisfitzStatzAchievementDefinition {
  id: string;
  name: string;
  description?: string;
  color: AchievementColor;
}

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

export function getMisfitzStatzAchievement(
  badgeId: string
): MisfitzStatzAchievementDefinition | undefined {
  return MISFITZ_STATZ_ACHIEVEMENTS.find(
    (achievement) => achievement.id === badgeId
  );
}
