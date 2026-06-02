/**
 * Shared domain types for Research Mixer.
 *
 * The whole app is built around four "ingredients" the user mixes together:
 * a Mood, a Goal, a Setting and a Vibe. Those produce a ConversationCard.
 *
 * These types are intentionally generic so the local template generator and a
 * future AI-powered generator can both satisfy the same `CardGenerator`
 * contract (see `lib/generator.ts`).
 */

/** Stable identifiers for each ingredient. Used as React keys and template keys. */
export type MoodId =
  | "stakeholder-chaos"
  | "synthesis-soup"
  | "recruiting-goblin"
  | "ai-anxiety"
  | "insight-graveyard"
  | "career-fog";

export type GoalId =
  | "advice"
  | "meet-someone"
  | "critique"
  | "vent"
  | "learn"
  | "buddy";

export type SettingId =
  | "event-breakout"
  | "coffee-chat"
  | "slack-thread"
  | "mentorship"
  | "team-retro"
  | "portfolio-review";

export type VibeId = "warm" | "direct" | "playful" | "strategic" | "spicy";

/** A selectable ingredient that renders as a card/chip in the mixer. */
export interface Ingredient<Id extends string> {
  id: Id;
  label: string;
  /** Short evocative emoji used on the chip and result card. */
  emoji: string;
  /** One-line description shown under the label / in tooltips. */
  blurb: string;
}

export interface Mood extends Ingredient<MoodId> {
  /** Topics this mood unlocks for the "Ask me about..." badge. */
  badgeTopics: string[];
  /** Pain points used to seed conversation starters. */
  tensions: string[];
}

export interface Goal extends Ingredient<GoalId> {
  /** A verb-phrase describing the intent, e.g. "trade advice on". */
  intent: string;
}

export interface Setting extends Ingredient<SettingId> {
  /** Plain-language "best used for" description shown on the card. */
  bestUsedFor: string;
}

export interface Vibe extends Ingredient<VibeId> {
  /** Accent colour token applied when this vibe is active. */
  accent: string;
  /** Tone hint blended into generated copy. */
  tone: string;
}

/** The four ingredient ids that fully describe a mix. */
export interface MixSelection {
  moodId: MoodId;
  goalId: GoalId;
  settingId: SettingId;
  vibeId: VibeId;
}

/** The generated artifact shown to the user and saved/shared. */
export interface ConversationCard {
  /** Unique id for saving/deduping. */
  id: string;
  title: string;
  conversationStarter: string;
  followUp: string;
  findSomeoneWho: string;
  bestUsedFor: string;
  /** The short text that goes on the shareable badge. */
  badge: string;
  /** Snapshot of the selection that produced this card. */
  selection: MixSelection;
  /** ISO timestamp of when the card was generated. */
  createdAt: string;
}

/**
 * Contract every generator must satisfy. The local template generator
 * implements this synchronously; a future API generator can return a Promise.
 */
export interface CardGenerator {
  generate(
    selection: MixSelection,
    /** Optional seed so "re-mix" can produce a fresh variant deterministically. */
    seed?: number,
  ): ConversationCard | Promise<ConversationCard>;
}
