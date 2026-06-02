import { MOOD_BY_ID } from "../data/moods";
import type { ConversationCard } from "../lib/types";
import { GlassSurface } from "./glass/GlassSurface";

interface SavedCardsProps {
  cards: ConversationCard[];
  onRemove: (id: string) => void;
}

/**
 * Saved-cards shelf. Each card preview is a small glass surface.
 * Future-ready: localStorage today, synced collections later.
 */
export function SavedCards({ cards, onRemove }: SavedCardsProps) {
  return (
    <section className="saved" aria-labelledby="saved-label">
      <div className="saved__head">
        <h2 id="saved-label" className="section-title">
          🔖 Saved cards
        </h2>
        <span className="saved__count">{cards.length}</span>
      </div>

      {cards.length === 0 ? (
        <p className="saved__empty">
          Cards you save are kept here on this device. Mix one you like and hit{" "}
          <strong>Save for later</strong>. (Account sync is on the roadmap.)
        </p>
      ) : (
        <ul className="saved__list">
          {cards.map((c) => {
            const mood = MOOD_BY_ID[c.selection.moodId];
            return (
              <li key={c.id}>
                <GlassSurface
                  type="rounded"
                  borderRadius={16}
                  tintOpacity={0.18}
                  className="saved__item"
                >
                  <span className="saved__emoji" aria-hidden="true">
                    {mood.emoji}
                  </span>
                  <div className="saved__meta">
                    <span className="saved__title">{c.title}</span>
                    <span className="saved__badge">{c.badge}</span>
                  </div>
                  <button
                    type="button"
                    className="saved__remove"
                    onClick={() => onRemove(c.id)}
                    aria-label={`Remove saved card: ${c.title}`}
                  >
                    ✕
                  </button>
                </GlassSurface>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
