import { DRINKS, DRINK_POOL, type DrinkId } from "../data/drinks";
import { SIGNATURE_MIXES } from "../data/specials";
import { VIBE_BY_ID } from "../data/vibes";
import { mix, lighten, darken } from "../lib/color";
import type { MixSelection, MoodId } from "../lib/types";

/** Deterministic hash of all four ingredients → a stable number. */
function hashSelection(sel: MixSelection): number {
  const key = `${sel.moodId}|${sel.goalId}|${sel.settingId}|${sel.vibeId}`;
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Resolve which real cocktail a selection is "served" as.
 * House Specials keep their signature drink; every other combination maps —
 * deterministically — to a drink from the pool, so changing any ingredient
 * pours a different drink and each combination has its own.
 */
export function drinkForSelection(sel: MixSelection): DrinkId {
  const special = SIGNATURE_MIXES.find(
    (m) =>
      m.selection.moodId === sel.moodId &&
      m.selection.goalId === sel.goalId &&
      m.selection.settingId === sel.settingId &&
      m.selection.vibeId === sel.vibeId,
  );
  if (special) return special.drinkId;
  return DRINK_POOL[hashSelection(sel) % DRINK_POOL.length];
}

/** Each mood carries a tint; blended with the vibe it gives every
 *  combination its own distinct backdrop colour. */
const MOOD_TINT: Record<MoodId, string> = {
  "stakeholder-chaos": "#8aa0d6", // storm blue
  "synthesis-soup": "#f0a35a", // broth orange
  "recruiting-goblin": "#e87d5e", // goblin coral
  "ai-anxiety": "#6cc6c0", // circuit teal
  "insight-graveyard": "#9a8fb0", // dusk violet
  "career-fog": "#aeb8c4", // fog grey-blue
};

/** A unique backdrop colour for a given mix: vibe accent led, mood tinted. */
export function blobColorForSelection(sel: MixSelection): string {
  const vibe = VIBE_BY_ID[sel.vibeId].accent;
  return mix(vibe, MOOD_TINT[sel.moodId], 0.4);
}

interface DrinkPhotoProps {
  drinkId: DrinkId;
  /** Hero = big floating preview; thumb = carousel card image. */
  variant?: "hero" | "thumb";
  /** Backdrop colour for the blob (per-combination). */
  accent?: string;
  /** Small emoji "ingredients" scattered around the drink (hero only). */
  scatter?: string[];
  className?: string;
}

/**
 * A background-removed cocktail cutout floating on a soft colour blob — clean,
 * playful, and modern, like a smoothie-ordering app. The blob colour is unique
 * per mix; gradient stops are computed in JS (no CSS color-mix).
 */
export function DrinkPhoto({
  drinkId,
  variant = "hero",
  accent = "#f5b07a",
  scatter = [],
  className = "",
}: DrinkPhotoProps) {
  const drink = DRINKS[drinkId];
  const style = {
    ["--blob-lite" as string]: lighten(accent, 0.22),
    ["--blob-deep" as string]: darken(accent, 0.18),
  } as React.CSSProperties;

  return (
    <figure className={`drink-photo drink-photo--${variant} ${className}`} style={style}>
      <span className="drink-photo__blob" aria-hidden="true" />
      {variant === "hero" &&
        scatter.map((bit, i) => (
          <span key={i} className={`drink-photo__bit drink-photo__bit--${i + 1}`} aria-hidden="true">
            {bit}
          </span>
        ))}
      <img
        className="drink-photo__img"
        src={drink.img}
        alt={`${drink.name} cocktail`}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}
