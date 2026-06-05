import type { VibeId } from "../lib/types";

/**
 * Photorealistic cocktail imagery (real drink photography, bundled locally
 * from TheCocktailDB). Each entry pairs a real cocktail with one of our mixes.
 */
export interface Drink {
  /** Real cocktail name shown to the user. */
  name: string;
  /** Path to the bundled photo. */
  img: string;
  /** Short tasting descriptor. */
  note: string;
}

export const DRINKS = {
  negroni: { name: "Negroni", img: "/assets/drinks/negroni.png", note: "Bitter, bold, unapologetic" },
  martini: { name: "Dry Martini", img: "/assets/drinks/martini.png", note: "Crisp and clean" },
  "whiskey-sour": { name: "Whiskey Sour", img: "/assets/drinks/whiskey-sour.png", note: "Balanced, considered" },
  margarita: { name: "Margarita", img: "/assets/drinks/margarita.png", note: "Bright and direct" },
  "old-fashioned": { name: "Old Fashioned", img: "/assets/drinks/old-fashioned.png", note: "Warm and reflective" },
  mojito: { name: "Mojito", img: "/assets/drinks/mojito.png", note: "Fresh and easy" },
  "espresso-martini": { name: "Espresso Martini", img: "/assets/drinks/espresso-martini.png", note: "Focused, awake" },
  "aperol-spritz": { name: "Aperol Spritz", img: "/assets/drinks/aperol-spritz.png", note: "Light and social" },
} as const;

export type DrinkId = keyof typeof DRINKS;

/** Custom mixes fall back to a drink chosen by the vibe. */
export const VIBE_DRINK: Record<VibeId, DrinkId> = {
  warm: "aperol-spritz",
  direct: "margarita",
  playful: "mojito",
  strategic: "whiskey-sour",
  spicy: "negroni",
};
