import type React from "react";
import { DrinkPhoto, drinkForSelection, blobColorForSelection } from "./DrinkPhoto";
import { DRINKS } from "../data/drinks";
import { SIGNATURE_MIXES } from "../data/specials";
import { MOOD_BY_ID } from "../data/moods";
import { GOAL_BY_ID } from "../data/goals";
import { SETTING_BY_ID } from "../data/settings";
import { VIBE_BY_ID } from "../data/vibes";
import type { GoalId, MoodId, SettingId, VibeId } from "../lib/types";

/** "Proof" (strength) of the mix, by vibe — pure flavour, reinforces the bar metaphor. */
const PROOF: Record<VibeId, { value: number; note: string }> = {
  warm: { value: 80, note: "Smooth" },
  direct: { value: 95, note: "Clean" },
  playful: { value: 100, note: "Sparkling" },
  strategic: { value: 90, note: "Aged" },
  spicy: { value: 120, note: "Overproof" },
};

/** The bartender's recommendation, by goal — witty, on-theme microcopy. */
const BARTENDER_NOTE: Record<GoalId, string> = {
  advice: "Served neat — one real problem, no garnish.",
  "meet-someone": "Best shared. Order two and find a stranger.",
  critique: "A strong pour. Ask them not to hold back.",
  vent: "On the rocks. Let it melt, then move on.",
  learn: "A tasting flight — sip how others do it.",
  buddy: "Buy one, gift one. Better with a regular.",
};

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

  const selection = { moodId, goalId, settingId, vibeId };
  // If the current selection matches a House Special, name the drink after it;
  // otherwise serve the real cocktail mapped to the vibe.
  const match = SIGNATURE_MIXES.find(
    (m) =>
      m.selection.moodId === moodId &&
      m.selection.goalId === goalId &&
      m.selection.settingId === settingId &&
      m.selection.vibeId === vibeId,
  );
  const drinkId = drinkForSelection(selection);
  const drink = DRINKS[drinkId];
  const drinkName = match ? match.name : drink.name;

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
        <span className="shaker__kicker">Now serving</span>
        <h2 className="shaker__title">Your Mix</h2>
      </div>

      {/* Live drink preview — a real cocktail cutout, chosen from the selection */}
      <div className={`drink-stage${isMixing ? " is-shaking" : ""}`}>
        <DrinkPhoto
          drinkId={drinkId}
          variant="hero"
          accent={blobColorForSelection(selection)}
          scatter={[mood.emoji, goal.emoji, "✨"]}
        />
      </div>
      <p className="drink-name">{drinkName}</p>
      <p className="drink-recipe">
        {match ? "House special" : "Served as " + drink.name} · {drink.note}
      </p>

      {/* Proof meter — strength of the mix, driven by the vibe */}
      <div className="shaker__proof">
        <div className="shaker__proof-label">
          <span>Proof</span>
          <span className="shaker__proof-value">
            {PROOF[vibeId].value}° · {PROOF[vibeId].note}
          </span>
        </div>
        <div
          className="shaker__proof-track"
          role="meter"
          aria-valuemin={70}
          aria-valuemax={120}
          aria-valuenow={PROOF[vibeId].value}
          aria-label={`Mix proof: ${PROOF[vibeId].value} degrees, ${PROOF[vibeId].note}`}
        >
          <span
            className="shaker__proof-fill"
            style={{ width: `${((PROOF[vibeId].value - 70) / 50) * 100}%` }}
          />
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

      {/* Bartender's note — changes with the chosen goal */}
      <p className="shaker__note">
        <span className="shaker__note-tag" aria-hidden="true">🧑‍🍳 Bartender</span>
        {BARTENDER_NOTE[goalId]}
      </p>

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
