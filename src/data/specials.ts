import type { MixSelection } from "../lib/types";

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
  selection: MixSelection;
}

export const SIGNATURE_MIXES: SignatureMix[] = [
  {
    id: "stakeholder-spritz",
    name: "The Stakeholder Spritz",
    emoji: "🥂",
    tagline: "Cut through the noise before a big readout.",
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
    selection: {
      moodId: "insight-graveyard",
      goalId: "vent",
      settingId: "slack-thread",
      vibeId: "warm",
    },
  },
];
