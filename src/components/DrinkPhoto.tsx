import { DRINKS, VIBE_DRINK, type DrinkId } from "../data/drinks";
import { SIGNATURE_MIXES } from "../data/specials";
import type { MixSelection } from "../lib/types";

/** Resolve which real cocktail a selection is "served" as. */
export function drinkForSelection(sel: MixSelection): DrinkId {
  const special = SIGNATURE_MIXES.find(
    (m) =>
      m.selection.moodId === sel.moodId &&
      m.selection.goalId === sel.goalId &&
      m.selection.settingId === sel.settingId &&
      m.selection.vibeId === sel.vibeId,
  );
  return special ? special.drinkId : VIBE_DRINK[sel.vibeId];
}

interface DrinkPhotoProps {
  drinkId: DrinkId;
  /** Hero = big floating preview; thumb = carousel card image. */
  variant?: "hero" | "thumb";
  /** Soft backdrop colour (usually the vibe accent). */
  accent?: string;
  /** Small emoji "ingredients" scattered around the drink (hero only). */
  scatter?: string[];
  className?: string;
}

/**
 * A background-removed cocktail cutout floating on a soft colour blob — clean,
 * playful, and modern, like a smoothie-ordering app.
 */
export function DrinkPhoto({
  drinkId,
  variant = "hero",
  accent = "#f5b07a",
  scatter = [],
  className = "",
}: DrinkPhotoProps) {
  const drink = DRINKS[drinkId];
  return (
    <figure
      className={`drink-photo drink-photo--${variant} ${className}`}
      style={{ ["--drink-accent" as string]: accent }}
    >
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
