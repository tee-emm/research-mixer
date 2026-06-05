import type { MixSelection } from "../lib/types";
import type { DrinkId } from "./drinks";

/**
 * House Specials — signature "research cocktails". Each is a named drink mapped
 * to a real UX-research scenario; selecting one fills all four ingredients at
 * once. Pure preset data — it just drives the existing selection setters.
 */
export interface SignatureMix {
  id: string;
  /** Cocktail name. */
  name: string;
  emoji: string;
  /** One-line "what it's for" — the research situation. */
  tagline: string;
  /** The real cocktail photo this special is served as. */
  drinkId: DrinkId;
  selection: MixSelection;
}

export const SIGNATURE_MIXES: SignatureMix[] = [
  {
    id: "stakeholder-spritz",
    name: "The Stakeholder Spritz",
    emoji: "🥂",
    tagline: "Cut through the noise before a big readout.",
    drinkId: "aperol-spritz",
    selection: {
      moodId: "stakeholder-chaos",
      goalId: "advice",
      settingId: "team-retro",
      vibeId: "direct",
    },
  },
  {
    id: "synthesis-sour",
    name: "Synthesis Sour",
    emoji: "🍋",
    tagline: "Untangle a messy affinity wall with a peer.",
    drinkId: "whiskey-sour",
    selection: {
      moodId: "synthesis-soup",
      goalId: "learn",
      settingId: "coffee-chat",
      vibeId: "strategic",
    },
  },
  {
    id: "goblin-martini",
    name: "Goblin Martini",
    emoji: "🍸",
    tagline: "Swap scrappy recruiting war stories.",
    drinkId: "martini",
    selection: {
      moodId: "recruiting-goblin",
      goalId: "meet-someone",
      settingId: "slack-thread",
      vibeId: "playful",
    },
  },
  {
    id: "ai-negroni",
    name: "AI Negroni",
    emoji: "🍷",
    tagline: "A stiff, honest take on AI in research.",
    drinkId: "negroni",
    selection: {
      moodId: "ai-anxiety",
      goalId: "critique",
      settingId: "portfolio-review",
      vibeId: "spicy",
    },
  },
  {
    id: "career-fog-flip",
    name: "Career Fog Flip",
    emoji: "🥃",
    tagline: "Talk a foggy next move through with a mentor.",
    drinkId: "old-fashioned",
    selection: {
      moodId: "career-fog",
      goalId: "advice",
      settingId: "mentorship",
      vibeId: "warm",
    },
  },
  {
    id: "graveyard-old-fashioned",
    name: "Graveyard Old Fashioned",
    emoji: "🪦",
    tagline: "Vent about insights gathering dust.",
    drinkId: "espresso-martini",
    selection: {
      moodId: "insight-graveyard",
      goalId: "vent",
      settingId: "slack-thread",
      vibeId: "warm",
    },
  },
];
