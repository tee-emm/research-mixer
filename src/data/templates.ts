import type { GoalId, VibeId } from "../lib/types";

/**
 * Copy templates for the local generator.
 *
 * The generator composes a card from small, swappable phrase pools rather than
 * one giant lookup table — this keeps combinations fresh (6×6×6×5 = 1080 mixes,
 * each with several variants) while staying fully template-based and offline.
 *
 * Placeholders the generator fills in:
 *   {tension}  — a pain point from the chosen Mood
 *   {topic}    — a badge topic from the chosen Mood
 *   {intent}   — the verb-phrase from the chosen Goal
 */

/** Title fragments keyed by goal — paired with the mood label by the generator. */
export const TITLE_TEMPLATES: Record<GoalId, string[]> = {
  advice: ["The {mood} Advice Round", "Second Opinion: {mood}", "{mood}, Solved Together"],
  "meet-someone": ["Finding Your {mood} People", "{mood} Kindred Spirits", "Two Sides of {mood}"],
  critique: ["{mood} Under the Loupe", "Honest Eyes on {mood}", "The {mood} Critique Table"],
  vent: ["{mood} Steam Valve", "Letting Off {mood}", "The {mood} Vent (Productive Edition)"],
  learn: ["Borrowing Brains on {mood}", "How They Survive {mood}", "{mood} Field Notes"],
  buddy: ["{mood} Accountability Pact", "A Buddy for {mood}", "{mood}, But Not Alone"],
};

/** Vibe-flavoured opener used to start the conversation starter. */
export const OPENERS: Record<VibeId, string[]> = {
  warm: ["I'd genuinely love your take —", "No pressure, but I'm curious:", "Can I borrow your brain for a sec?"],
  direct: ["Quick one:", "Straight to it —", "Here's what I'm wrestling with:"],
  playful: ["Okay, confession time:", "Hot take incoming —", "Help me settle something:"],
  strategic: ["Zooming out for a second —", "Big picture question:", "If we're being strategic:"],
  spicy: ["Unpopular opinion, maybe:", "I'll just say it —", "Permission to be honest?"],
};

/** Body of the starter, keyed by goal. Uses {tension} and {intent}. */
export const STARTER_BODIES: Record<GoalId, string[]> = {
  advice: [
    "how do you handle {tension}? I keep hitting the same wall.",
    "what's worked for you with {tension}? I want to {intent} it.",
  ],
  "meet-someone": [
    "is anyone else dealing with {tension}? I'd love to {intent} this.",
    "I'm hoping to {intent} this — does {tension} sound familiar to you?",
  ],
  critique: [
    "I want the honest version: where am I going wrong with {tension}?",
    "tell me what you'd change — I'm too close to {tension} to see it.",
  ],
  vent: [
    "I just need to say it: {tension} has been a lot lately.",
    "{tension} broke me a little this week. What's one thing that helps you reset?",
  ],
  learn: [
    "how do the people you admire deal with {tension}?",
    "I want to {intent} this — what's the move you wish you'd learned sooner about {tension}?",
  ],
  buddy: [
    "want to be accountability buddies on {tension}? I'll check in if you will.",
    "looking for someone to {intent} with — {tension} is more fun with a partner.",
  ],
};

/** Follow-up questions to deepen the thread, keyed by goal. */
export const FOLLOW_UPS: Record<GoalId, string[]> = {
  advice: ["What would you do differently if you started today?", "What's the one thing you'd skip entirely?"],
  "meet-someone": ["What first got you into this corner of research?", "What are you trying to figure out right now?"],
  critique: ["What's the weakest part — be specific?", "If you only fixed one thing, what would it be?"],
  vent: ["What helps you put it down at the end of the day?", "What boundary finally stuck for you?"],
  learn: ["Where did you learn that — a person, a book, trial by fire?", "What do you still find genuinely hard?"],
  buddy: ["What cadence actually works for you — weekly, monthly?", "What does 'a good check-in' look like to you?"],
};

/** "Find someone who..." prompt endings — combined with a mood topic. */
export const FIND_SOMEONE: string[] = [
  "...has strong opinions about {topic}.",
  "...learned {topic} the hard way.",
  "...is also figuring out {topic} right now.",
  "...could teach a whole talk on {topic}.",
];
