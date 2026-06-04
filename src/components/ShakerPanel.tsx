import type React from "react";
import { MOOD_BY_ID } from "../data/moods";
import { GOAL_BY_ID } from "../data/goals";
import { SETTING_BY_ID } from "../data/settings";
import { VIBE_BY_ID } from "../data/vibes";
import type { GoalId, MoodId, SettingId, VibeId } from "../lib/types";

interface ShakerPanelProps {
  moodId: MoodId;
  goalId: GoalId;
  settingId: SettingId;
  vibeId: VibeId;
  isMixing: boolean;
  hasCard: boolean;
  onMix: () => void;
}

/**
 * "Your Mix" — the central shaker. Shows the four chosen ingredients as chips
 * that drop into the shaker (re-animate on change via `key`), and houses the
 * prominent "Shake it up!" CTA. This is the heart of the mixer-bar metaphor.
 */
export function ShakerPanel({
  moodId,
  goalId,
  settingId,
  vibeId,
  isMixing,
  hasCard,
  onMix,
}: ShakerPanelProps) {
  const mood = MOOD_BY_ID[moodId];
  const goal = GOAL_BY_ID[goalId];
  const setting = SETTING_BY_ID[settingId];
  const vibe = VIBE_BY_ID[vibeId];

  // Each chip keyed by its value so React remounts it on change → drop animation.
  const ingredients = [
    { role: "Mood", emoji: mood.emoji, label: mood.label, key: `mood-${moodId}` },
    { role: "Goal", emoji: goal.emoji, label: goal.label, key: `goal-${goalId}` },
    { role: "Setting", emoji: setting.emoji, label: setting.label, key: `set-${settingId}` },
    { role: "Vibe", emoji: vibe.emoji, label: vibe.label, key: `vibe-${vibeId}`, accent: vibe.accent },
  ];

  return (
    <section
      className={`shaker${isMixing ? " is-shaking" : ""}`}
      aria-label="Your mix"
      style={{ ["--vibe-accent" as string]: vibe.accent }}
    >
      <div className="shaker__head">
        <span className="shaker__icon" aria-hidden="true">🍸</span>
        <div>
          <h2 className="shaker__title">Your Mix</h2>
          <p className="shaker__sub">Four ingredients in the shaker</p>
        </div>
      </div>

      <ul className="shaker__chips">
        {ingredients.map((ing) => (
          <li
            key={ing.key}
            className="mix-chip"
            style={
              ing.accent
                ? ({ ["--chip-accent" as string]: ing.accent } as React.CSSProperties)
                : undefined
            }
          >
            <span className="mix-chip__role">{ing.role}</span>
            <span className="mix-chip__body">
              <span className="mix-chip__emoji" aria-hidden="true">{ing.emoji}</span>
              <span className="mix-chip__label">{ing.label}</span>
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`btn btn--primary btn--shake${isMixing ? " is-shaking" : ""}`}
        onClick={onMix}
        disabled={isMixing}
        aria-live="polite"
      >
        <span className="btn--shake__icon" aria-hidden="true">🍸</span>
        {isMixing ? "Shaking…" : hasCard ? "Shake it up again" : "Shake it up!"}
      </button>
      <p className="shaker__hint">
        {hasCard
          ? "Same ingredients, fresh card — shake for a new variant."
          : "Mix the ingredients and draw your conversation card."}
      </p>
    </section>
  );
}
