"use client";

import Link from "next/link";
import { getMisfitzStatzAchievement } from "./achievements";
import type { LeaderboardViewProps } from "./LeaderboardTypes";

export default function LeaderboardDesktop({
  data,
  category,
  formatValue,
  onReport,
}: LeaderboardViewProps) {
  return (
    <div className="overflow-x-auto hide-scrollbar">
      <div className="min-w-[760px] space-y-4">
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
            <div key={player.player_id} className={`rounded-xl p-5 ${border}`}>
              <div className="flex items-start justify-between gap-6">
                <div className="flex gap-5">
                  <div className="w-14 text-center">
                    <div className="text-3xl font-bold">
                      {player.rank <= 3 ? player.rank : `#${player.rank}`}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                    <Link
                      href={`/stats/#${id}`}
                      className="text-xl font-semibold transition hover:text-lime-400"
                    >
                      {player.player_name}
                    </Link>
                    <span className="text-sm text-slate-500">{id}</span>
                    {badge && (
                      <span
                        className="rounded-full px-3 py-1 text-xs font-medium transition-transform"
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
                </div>

                <div className="flex items-center gap-4">
                  <div className="min-w-[70px] text-right text-2xl font-bold">
                    {formatValue(category, player.value)}
                  </div>
                  <button
                    onClick={() => onReport(player)}
                    aria-label={`Report ${player.player_name}`}
                    className="rounded-xl border border-white/15 bg-[#a63126] px-4 py-2 text-sm font-semibold backdrop-blur-xl transition hover:border-[#c93224] hover:bg-[#e31907]"
                  >
                    !
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
