"use client";

import { useState } from "react";
import {
  getMisfitzStatzAchievement,
  type GameAchievementDisplayItem,
} from "./achievements";

type AchievementEntry = string | GameAchievementDisplayItem;

interface AchievementDisplayProps {
  achievements: AchievementEntry[];
  type: "statz" | "game";
}

function isGameAchievement(
  achievement: AchievementEntry
): achievement is GameAchievementDisplayItem {
  return typeof achievement !== "string";
}

function formatValue(value: number, unit?: "hours"): string {
  if (unit === "hours") return `${value.toLocaleString("en-US")} hours`;
  return value.toLocaleString("en-US");
}

export default function AchievementDisplay({
  achievements,
  type,
}: AchievementDisplayProps) {
  const [selectedAchievement, setSelectedAchievement] =
    useState<AchievementEntry | null>(null);
  const [showAll, setShowAll] = useState(false);

  if (achievements.length === 0) {
    return <p className="text-sm text-white/35">No badges earned yet.</p>;
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {(type === "game" && !showAll ? achievements.slice(0, 7) : achievements).map((achievement) => {
          if (type === "game") {
            if (!isGameAchievement(achievement)) return null;
            return (
              <button
                key={achievement.id}
                type="button"
                onClick={() => setSelectedAchievement(achievement)}
                className="rounded-full px-3 py-1 text-xs font-medium transition-transform"
                style={{
                  backgroundColor: `${achievement.color.background}B3`,
                  border: `1px solid ${achievement.color.border}B3`,
                  color: achievement.color.text,
                }}
              >
                {achievement.name}
              </button>
            );
          }

          if (typeof achievement !== "string") return null;
          const definition = getMisfitzStatzAchievement(achievement);
          return (
            <button
              key={achievement}
              type="button"
              onClick={() => setSelectedAchievement(achievement)}
              className="rounded-full px-3 py-1 text-xs font-medium transition-transform"
              style={{
                backgroundColor: definition
                  ? `${definition.color.background}B3`
                  : "rgba(255, 255, 255, 0.1)",
                border: `1px solid ${definition?.color.border ?? "rgba(255, 255, 255, 0.15)"}`,
                color: definition?.color.text ?? "#FFFFFF",
              }}
            >
              {definition?.name ?? achievement}
            </button>
          );
        })}
        {type === "game" && achievements.length > 7 && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="flex h-6 min-w-6 items-center justify-center rounded-full border border-white/20 bg-white/5 px-2 text-xs font-bold text-white/60 transition hover:bg-white/10 hover:text-white"
            title="Show all achievements"
            aria-label="Show all achievements"
          >
            +
          </button>
        )}
        {type === "game" && achievements.length > 7 && showAll && (
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="flex h-6 min-w-6 items-center justify-center rounded-full border border-white/20 bg-white/5 px-2 text-xs font-bold text-white/60 transition hover:bg-white/10 hover:text-white"
            title="Show fewer achievements"
            aria-label="Show fewer achievements"
          >
            −
          </button>
        )}
      </div>

      {selectedAchievement !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedAchievement(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {typeof selectedAchievement !== "string" ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedAchievement.name}</h3>
                    <p className="mt-1 text-sm text-white/50">Level {selectedAchievement.level}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedAchievement(null)}
                    className="text-xl text-white/40 transition-colors hover:text-white"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
                <div
                  className="mt-5 rounded-xl px-4 py-3"
                  style={{
                    backgroundColor: selectedAchievement.color.background,
                    color: selectedAchievement.color.text,
                  }}
                >
                  <span className="font-semibold">{selectedAchievement.name}</span>
                </div>
                <p className="mt-5 text-sm leading-6 text-white/70">{selectedAchievement.description}</p>
                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-white/50">Required</span>
                    <span className="text-sm font-semibold text-white">
                      {formatValue(selectedAchievement.requiredValue, selectedAchievement.unit)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-white/50">Current</span>
                    <span className="text-sm font-semibold text-white">
                      {formatValue(selectedAchievement.currentValue, selectedAchievement.unit)}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {getMisfitzStatzAchievement(selectedAchievement)?.name ?? selectedAchievement}
                    </h3>
                    <p className="mt-1 text-sm text-white/50">MisfitzStatz Achievement</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedAchievement(null)}
                    className="text-xl text-white/40 transition-colors hover:text-white"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
                {getMisfitzStatzAchievement(selectedAchievement)?.description && (
                  <p className="mt-5 text-sm leading-6 text-white/70">
                    {getMisfitzStatzAchievement(selectedAchievement)?.description}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
