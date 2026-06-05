import { SIGNATURE_MIXES } from "../data/specials";
import { DrinkPhoto } from "./DrinkPhoto";
import { VIBE_BY_ID } from "../data/vibes";
import type { MixSelection } from "../lib/types";

interface SignatureMixesProps {
  current: MixSelection;
  onPick: (selection: MixSelection) => void;
}

function sameSelection(a: MixSelection, b: MixSelection): boolean {
  return (
    a.moodId === b.moodId &&
    a.goalId === b.goalId &&
    a.settingId === b.settingId &&
    a.vibeId === b.vibeId
  );
}

/**
 * "House Specials" — the bar menu. A scrollable strip of signature research
 * cocktails; tapping one pours all four ingredients into the mixer at once.
 * Reinforces the cocktail-bar metaphor and doubles as a fast quick-start.
 */
export function SignatureMixes({ current, onPick }: SignatureMixesProps) {
  return (
    <section className="specials" aria-labelledby="specials-label">
      <div className="specials__head">
        <h2 id="specials-label" className="specials__title">
          <span aria-hidden="true">📖</span> House Specials
        </h2>
        <p className="specials__sub">
          Order a signature mix — or build your own below.
        </p>
      </div>

      <ul className="specials__list">
        {SIGNATURE_MIXES.map((mix) => {
          const active = sameSelection(current, mix.selection);
          return (
            <li key={mix.id} className="specials__item">
              <button
                type="button"
                className={`special-card${active ? " special-card--active" : ""}`}
                aria-pressed={active}
                onClick={() => onPick(mix.selection)}
              >
                <span className="special-card__photo">
                  <DrinkPhoto
                    drinkId={mix.drinkId}
                    variant="thumb"
                    accent={VIBE_BY_ID[mix.selection.vibeId].accent}
                  />
                  <span className="special-card__emoji" aria-hidden="true">
                    {mix.emoji}
                  </span>
                </span>
                <span className="special-card__body">
                  <span className="special-card__name">{mix.name}</span>
                  <span className="special-card__tagline">{mix.tagline}</span>
                  <span className="special-card__cta" aria-hidden="true">
                    {active ? "Now serving ✓" : "Order this"}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
