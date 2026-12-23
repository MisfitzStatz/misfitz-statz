export interface LeaderboardEntry {
  rank: number;
  player_name: string;
  player_id: string;
  value: number;
  updated_at: number;
  highest_badge?: string | null;
}

export interface LeaderboardResponse {
  seasonId?: string;
  season?: string;
  category: string;
  count: number;
  data: LeaderboardEntry[];
}

export interface LeaderboardViewProps {
  data: LeaderboardEntry[];
  category: string;
  formatValue: (category: string, value: number) => string;
  onReport: (player: LeaderboardEntry) => void;
}
