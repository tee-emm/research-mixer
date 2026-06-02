import type { ConversationCard } from "./types";

/**
 * Saved-cards persistence. Today this is localStorage-backed; the async-friendly
 * interface means it can be replaced by a real backend (user accounts, sync)
 * without touching the UI. This is the "future-ready saving area" hook.
 */
const STORAGE_KEY = "research-mixer:saved-cards:v1";

export interface CardStore {
  list(): ConversationCard[];
  save(card: ConversationCard): ConversationCard[];
  remove(id: string): ConversationCard[];
}

function read(): ConversationCard[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ConversationCard[]) : [];
  } catch {
    return [];
  }
}

function write(cards: ConversationCard[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch {
    /* storage full / disabled — saving is best-effort for now */
  }
}

export const localCardStore: CardStore = {
  list: () => read(),
  save(card) {
    const cards = read();
    // De-dupe by id, newest first.
    const next = [card, ...cards.filter((c) => c.id !== card.id)];
    write(next);
    return next;
  },
  remove(id) {
    const next = read().filter((c) => c.id !== id);
    write(next);
    return next;
  },
};
