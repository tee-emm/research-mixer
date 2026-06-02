import type { Goal } from "../lib/types";

/** Community Goals — what the user actually wants out of the conversation. */
export const GOALS: Goal[] = [
  {
    id: "advice",
    label: "I want advice",
    emoji: "🧭",
    blurb: "Get a second brain on a real problem.",
    intent: "trade advice on",
  },
  {
    id: "meet-someone",
    label: "I want to meet someone",
    emoji: "🤝",
    blurb: "Make one genuine connection, not ten cards.",
    intent: "find someone who gets",
  },
  {
    id: "critique",
    label: "I want critique",
    emoji: "🔍",
    blurb: "Ask for the honest, useful version.",
    intent: "get sharp critique on",
  },
  {
    id: "vent",
    label: "I want to vent productively",
    emoji: "🌋",
    blurb: "Let off steam and leave with one next step.",
    intent: "vent — productively — about",
  },
  {
    id: "learn",
    label: "I want to learn",
    emoji: "📚",
    blurb: "Borrow how someone smarter does it.",
    intent: "learn how others handle",
  },
  {
    id: "buddy",
    label: "I want a buddy",
    emoji: "👯",
    blurb: "Find an ongoing accountability partner.",
    intent: "find a buddy for",
  },
];

export const GOAL_BY_ID = Object.fromEntries(
  GOALS.map((g) => [g.id, g]),
) as Record<Goal["id"], Goal>;
