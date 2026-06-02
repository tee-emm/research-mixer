import type { Vibe } from "../lib/types";

/**
 * Vibe Dial — the tone modifier. Order matters: the dial is a 1-D slider that
 * runs from Warm → Spicy, so this array doubles as the dial's stops.
 */
export const VIBES: Vibe[] = [
  {
    id: "warm",
    label: "Warm",
    emoji: "🫶",
    blurb: "Generous, encouraging, human first.",
    accent: "#E8895C",
    tone: "warm and encouraging",
  },
  {
    id: "direct",
    label: "Direct",
    emoji: "🎯",
    blurb: "Clear, concise, no throat-clearing.",
    accent: "#3F7E8C",
    tone: "clear and direct",
  },
  {
    id: "playful",
    label: "Playful",
    emoji: "🎈",
    blurb: "Light, curious, a little cheeky.",
    accent: "#C2548F",
    tone: "playful and curious",
  },
  {
    id: "strategic",
    label: "Strategic",
    emoji: "♟️",
    blurb: "Outcome-focused and big-picture.",
    accent: "#6B5BA6",
    tone: "strategic and outcome-focused",
  },
  {
    id: "spicy",
    label: "Spicy but professional",
    emoji: "🌶️",
    blurb: "Honest, opinionated, still kind.",
    accent: "#C8453B",
    tone: "candid and a little spicy, but still kind",
  },
];

export const VIBE_BY_ID = Object.fromEntries(
  VIBES.map((v) => [v.id, v]),
) as Record<Vibe["id"], Vibe>;
