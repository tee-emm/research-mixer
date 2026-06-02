import type {
  CardGenerator,
  ConversationCard,
  MixSelection,
} from "./types";
import { MOOD_BY_ID } from "../data/moods";
import { GOAL_BY_ID } from "../data/goals";
import { SETTING_BY_ID } from "../data/settings";
import { VIBE_BY_ID } from "../data/vibes";
import {
  FIND_SOMEONE,
  FOLLOW_UPS,
  OPENERS,
  STARTER_BODIES,
  TITLE_TEMPLATES,
} from "../data/templates";
import { mulberry32, pick, seedFrom } from "./random";

/** Stable string key for a selection — used for seeding and dedupe. */
export function mixKey(s: MixSelection): string {
  return `${s.moodId}|${s.goalId}|${s.settingId}|${s.vibeId}`;
}

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? `{${k}}`);
}

function uid(): string {
  return `card_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

/**
 * Local, fully-offline generator. Composes a card from the template phrase
 * pools using a seeded PRNG so the same selection + seed is reproducible, but
 * "re-mix" (bumping the seed) yields a fresh variant.
 */
export class LocalCardGenerator implements CardGenerator {
  generate(selection: MixSelection, seed = 0): ConversationCard {
    const mood = MOOD_BY_ID[selection.moodId];
    const goal = GOAL_BY_ID[selection.goalId];
    const setting = SETTING_BY_ID[selection.settingId];
    const vibe = VIBE_BY_ID[selection.vibeId];

    const rng = mulberry32(seedFrom(mixKey(selection), seed));
    // Draw a handful of independent random values so each field varies freely.
    const r = Array.from({ length: 8 }, () => rng());

    const tension = pick(mood.tensions, r[0]);
    const topic = pick(mood.badgeTopics, r[1]);

    const vars = { mood: mood.label, tension, topic, intent: goal.intent };

    const title = fill(pick(TITLE_TEMPLATES[goal.id], r[2]), vars);
    const opener = pick(OPENERS[vibe.id], r[3]);
    const body = fill(pick(STARTER_BODIES[goal.id], r[4]), vars);
    const conversationStarter = `${opener} ${body}`;
    const followUp = pick(FOLLOW_UPS[goal.id], r[5]);
    const findSomeoneWho = `Find someone who ${fill(
      pick(FIND_SOMEONE, r[6]),
      vars,
    ).replace(/^\.\.\./, "")}`;
    const bestUsedFor = `${setting.bestUsedFor} Keep it ${vibe.tone}.`;
    const badge = `Ask me about ${pick(mood.badgeTopics, r[7])}`;

    return {
      id: uid(),
      title,
      conversationStarter,
      followUp,
      findSomeoneWho,
      bestUsedFor,
      badge,
      selection,
      createdAt: new Date().toISOString(),
    };
  }
}

/**
 * The generator the app uses today. Swapping in an API-backed generator later
 * is a one-line change here — everything else depends only on `CardGenerator`.
 *
 * Example future shape:
 *   export const cardGenerator = import.meta.env.VITE_AI_ENABLED
 *     ? new ApiCardGenerator(import.meta.env.VITE_AI_ENDPOINT)
 *     : new LocalCardGenerator();
 */
export const cardGenerator: CardGenerator = new LocalCardGenerator();
