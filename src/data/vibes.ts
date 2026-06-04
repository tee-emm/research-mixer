import type { Vibe } from "../lib/types";

/**
 * Vibe Dial — the tone modifier. Accent colours now map to the Learners
 * editorial card palette (peach, cyan, pink, purple, lime) so vibe-accented
 * glass tints and selected chips read on the cream background.
 */
export const VIBES: Vibe[] = [
  {
    id: "warm",
    label: "Warm",
    emoji: "🫶",
    blurb: "Generous, encouraging, human first.",
    accent: "#f5b07a",   // Learners peach/orange
    tone: "warm and encouraging",
  },
  {
    id: "direct",
    label: "Direct",
    emoji: "🎯",
    blurb: "Clear, concise, no throat-clearing.",
    accent: "#85d9e8",   // Learners cyan
    tone: "clear and direct",
  },
  {
    id: "playful",
    label: "Playful",
    emoji: "🎈",
    blurb: "Light, curious, a little cheeky.",
    accent: "#f4a0a0",   // Learners salmon pink
    tone: "playful and curious",
  },
  {
    id: "strategic",
    label: "Strategic",
    emoji: "♟️",
    blurb: "Outcome-focused and big-picture.",
    accent: "#b8b0e8",   // Learners lavender purple
    tone: "strategic and outcome-focused",
  },
  {
    id: "spicy",
    label: "Spicy but professional",
    emoji: "🌶️",
    blurb: "Honest, opinionated, still kind.",
    accent: "#c8f036",   // Learners lime — the boldest accent
    tone: "candid and a little spicy, but still kind",
  },
];

export const VIBE_BY_ID = Object.fromEntries(
  VIBES.map((v) => [v.id, v]),
) as Record<Vibe["id"], Vibe>;
