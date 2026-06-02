import type { Mood } from "../lib/types";

/**
 * Research Moods — the emotional "base spirit" of the mix.
 * `tensions` feed conversation starters; `badgeTopics` feed the badge.
 */
export const MOODS: Mood[] = [
  {
    id: "stakeholder-chaos",
    label: "Stakeholder Chaos",
    emoji: "🌪️",
    blurb: "Too many opinions, not enough alignment.",
    tensions: [
      "stakeholders who each want a different study",
      "decisions getting made without the research",
      "translating findings for people who skim",
    ],
    badgeTopics: [
      "managing competing stakeholders",
      "research roadmaps that survive reorgs",
      "saying no without burning bridges",
    ],
  },
  {
    id: "synthesis-soup",
    label: "Synthesis Soup",
    emoji: "🍲",
    blurb: "Drowning in sticky notes and half-themes.",
    tensions: [
      "a wall of notes that won't resolve into themes",
      "knowing when synthesis is 'done enough'",
      "affinity maps that take longer than the study",
    ],
    badgeTopics: [
      "synthesis that doesn't take three weeks",
      "tagging and theming systems",
      "turning messy notes into a crisp story",
    ],
  },
  {
    id: "recruiting-goblin",
    label: "Recruiting Goblin Mode",
    emoji: "👹",
    blurb: "Doing whatever it takes to find participants.",
    tensions: [
      "no-shows and flaky panels",
      "recruiting a niche segment on no budget",
      "screeners that still let the wrong people in",
    ],
    badgeTopics: [
      "scrappy participant recruiting",
      "screeners that actually screen",
      "incentives that don't break the budget",
    ],
  },
  {
    id: "ai-anxiety",
    label: "AI Anxiety",
    emoji: "🤖",
    blurb: "Excited, suspicious, and a little overwhelmed.",
    tensions: [
      "AI 'insights' that skip the actual humans",
      "leadership expecting research at AI speed",
      "where automation helps vs. where it lies",
    ],
    badgeTopics: [
      "using AI in research without losing rigour",
      "what to automate vs. keep human",
      "spotting confident-but-wrong AI output",
    ],
  },
  {
    id: "insight-graveyard",
    label: "Insight Graveyard",
    emoji: "🪦",
    blurb: "Great findings, quietly gathering dust.",
    tensions: [
      "decks that get read once and forgotten",
      "insights that never reach the roadmap",
      "re-running studies someone already did",
    ],
    badgeTopics: [
      "making insights stick after the readout",
      "research repositories people actually use",
      "measuring research impact",
    ],
  },
  {
    id: "career-fog",
    label: "Career Fog",
    emoji: "🌫️",
    blurb: "Unsure what the next move even looks like.",
    tensions: [
      "IC vs. management with no clear ladder",
      "feeling stuck without knowing why",
      "portfolios that don't show the thinking",
    ],
    badgeTopics: [
      "navigating a foggy research career",
      "leveling up without a clear ladder",
      "portfolios that show your thinking",
    ],
  },
];

export const MOOD_BY_ID = Object.fromEntries(
  MOODS.map((m) => [m.id, m]),
) as Record<Mood["id"], Mood>;
