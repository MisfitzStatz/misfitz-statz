/**
 * MisfitzStatz badge definitions used to render the badge ID returned by the API.
 * Valid badge IDs and their priority are defined by the backend achievements.json.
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
    name: "Admin",
    description: "An official Misfitz Statz or Antihero Studios account",
    color: {
      background: "#D64545",
      border: "#D64545",
      text: "#FFFFFF",
    },
  },
  {
    id: "No24De",
    name: "Official Developer",
    description: "Official Developer of Antihero Studios",
    color: {
      background: "#3B82F6",
      border: "#3B82F6",
      text: "#FFFFFF",
    },
  },
  {
    id: "Oc09CC",
    name: "Content creator",
    description: "Official content creator of Antihero Studios",
    color: {
      background: "#22CA00",
      border: "#33FA01",
      text: "#FFFFFF",
    },
  },
  {
    id: "201stH",
    name: "1st Hour Supporter",
    description: "One of the first users joining MisfitzStatz",
    color: {
      background: "#F59E0B",
      border: "#F59E0B",
      text: "#111111",
    },
  },
  {
    id: "AHPA06",
    name: "Pre Alpha Player",
    description: "Pre-Alpha player",
    color: {
      background: "#14B8A6",
      border: "#14B8A6",
      text: "#FFFFFF",
    },
  },
  {
    id: "LPlay1",
    name: "Touch grass",
    description: "Player with most playtime on MisfitzStatz",
    color: {
      background: "#84CC16",
      border: "#84CC16",
      text: "#111111",
    },
  },
  {
    id: "LReli1",
    name: "Private Museum",
    description: "Extracted the highest amount of relics",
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
    description: "Killed the most players",
    color: {
      background: "#F97316",
      border: "#F97316",
      text: "#FFFFFF",
    },
  },
  {
    id: "LGear1",
    name: "Valueable",
    description: "Valueable",
    color: {
      background: "#7DD3FC",
      border: "#7DD3FC",
      text: "#0F172A",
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
