import type { Setting } from "../lib/types";

/** Conversation Settings — where the conversation is going to happen. */
export const SETTINGS: Setting[] = [
  {
    id: "event-breakout",
    label: "Event breakout",
    emoji: "🎟️",
    blurb: "A noisy room and 12 minutes.",
    bestUsedFor:
      "Breaking the ice in a busy breakout room when you have one small-group window.",
  },
  {
    id: "coffee-chat",
    label: "Coffee chat",
    emoji: "☕",
    blurb: "One-on-one, low stakes, high signal.",
    bestUsedFor:
      "A relaxed 1:1 where you can go a layer deeper than small talk.",
  },
  {
    id: "slack-thread",
    label: "Slack / Discord thread",
    emoji: "💬",
    blurb: "Async, searchable, slightly performative.",
    bestUsedFor:
      "Kicking off an async thread that invites replies instead of crickets.",
  },
  {
    id: "mentorship",
    label: "Mentorship session",
    emoji: "🌱",
    blurb: "Intentional time with someone ahead of you.",
    bestUsedFor:
      "Making the most of scheduled mentor time with a focused, honest prompt.",
  },
  {
    id: "team-retro",
    label: "Team retro",
    emoji: "🔄",
    blurb: "Safe space to look back together.",
    bestUsedFor:
      "Opening a retro with a prompt that gets past 'it was fine'.",
  },
  {
    id: "portfolio-review",
    label: "Portfolio review",
    emoji: "🖼️",
    blurb: "Show the thinking, not just the screens.",
    bestUsedFor:
      "Steering a portfolio review toward decisions and trade-offs, not pixels.",
  },
];

export const SETTING_BY_ID = Object.fromEntries(
  SETTINGS.map((s) => [s.id, s]),
) as Record<Setting["id"], Setting>;
