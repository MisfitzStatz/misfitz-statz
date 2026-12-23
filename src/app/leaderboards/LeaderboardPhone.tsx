"use client";

import Link from "next/link";
import { getMisfitzStatzAchievement } from "./achievements";
import type { LeaderboardViewProps } from "./LeaderboardTypes";

export default function LeaderboardPhone({
  data,
  category,
  formatValue,
  onReport,
}: LeaderboardViewProps) {
  return (
    <div className="space-y-3">
      {data.map((player) => {
        const id = player.player_id.replace("Player:", "");
        const badge = player.highest_badge
          ? getMisfitzStatzAchievement(player.highest_badge)
          : undefined;
        let border = "border border-slate-700 bg-slate-900";

        if (player.rank === 1) {
          border = "border-2 border-yellow-400 bg-yellow-500/10";
        } else if (player.rank === 2) {
          border = "border-2 border-gray-300 bg-gray-300/10";
        } else if (player.rank === 3) {
          border = "border-2 border-orange-400 bg-orange-500/10";
        }

        return (
          <div key={player.player_id} className={`rounded-xl p-3 ${border}`}>
            <div className="flex min-w-0 items-center gap-2">
              <div className="w-9 shrink-0 text-center text-lg font-bold">
                {player.rank <= 3 ? player.rank : `#${player.rank}`}
              </div>

              <div className="flex min-w-0 flex-1 items-center gap-2">
              <Link
                href={`/stats/#${id}`}
                className="max-w-[46%] truncate text-sm font-semibold transition hover:text-lime-400"
              >
                {player.player_name}
              </Link>

              <span className="min-w-0 truncate text-[11px] text-slate-500">
                {id}
              </span>

              {badge && (
                <span
                  className="ml-11 mt-1 w-fit max-w-[calc(100%-2.75rem)] truncate rounded-full px-2 py-1 text-[10px] font-medium"
                  style={{
                    backgroundColor: `${badge.color.background}B3`,
                    border: `1px solid ${badge.color.border}B3`,
                    color: badge.color.text,
                  }}
                  title={badge.description}
                >
                  {badge.name}
                </span>
              )}
            </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <div className="whitespace-nowrap text-right text-base font-bold">
                  {formatValue(category, player.value)}
                </div>

                <button
                  onClick={() => onReport(player)}
                  aria-label={`Report ${player.player_name}`}
                  className="flex h-7 w-7 min-h-7 min-w-7 shrink-0 aspect-square items-center justify-center rounded-md border border-white/15 bg-[#a63126] p-0 text-[11px] leading-none font-semibold backdrop-blur-xl transition hover:border-[#c93224] hover:bg-[#e31907]"
                >
                  !
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
