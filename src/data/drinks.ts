/**
 * Photorealistic cocktail imagery (real drink photography, bundled locally
 * from TheCocktailDB, backgrounds removed). Each entry pairs a real cocktail
 * with one of our mixes.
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
  "moscow-mule": { name: "Moscow Mule", img: "/assets/drinks/moscow-mule.png", note: "Cool, coppery, sharp" },
  "old-fashioned": { name: "Old Fashioned", img: "/assets/drinks/old-fashioned.png", note: "Warm and reflective" },
  mojito: { name: "Mojito", img: "/assets/drinks/mojito.png", note: "Fresh and easy" },
  "black-russian": { name: "Black Russian", img: "/assets/drinks/black-russian.png", note: "Dark and brooding" },
  "aperol-spritz": { name: "Aperol Spritz", img: "/assets/drinks/aperol-spritz.png", note: "Light and social" },
  "pina-colada": { name: "Piña Colada", img: "/assets/drinks/pina-colada.png", note: "Creamy and tropical" },
  "blue-lagoon": { name: "Blue Lagoon", img: "/assets/drinks/blue-lagoon.png", note: "Electric and breezy" },
  "tequila-sunrise": { name: "Tequila Sunrise", img: "/assets/drinks/tequila-sunrise.png", note: "Bright and layered" },
  "bloody-mary": { name: "Bloody Mary", img: "/assets/drinks/bloody-mary.png", note: "Savoury and bracing" },
  "mai-tai": { name: "Mai Tai", img: "/assets/drinks/mai-tai.png", note: "Tiki and playful" },
  "sex-on-the-beach": { name: "Beach Cooler", img: "/assets/drinks/sex-on-the-beach.png", note: "Fruity and easy" },
  caipirinha: { name: "Caipirinha", img: "/assets/drinks/caipirinha.png", note: "Zesty and sharp" },
  "cuba-libre": { name: "Cuba Libre", img: "/assets/drinks/cuba-libre.png", note: "Cola-dark and simple" },
  "singapore-sling": { name: "Singapore Sling", img: "/assets/drinks/singapore-sling.png", note: "Lush and floral" },
  "dark-stormy": { name: "Dark 'n' Stormy", img: "/assets/drinks/dark-stormy.png", note: "Spicy and stormy" },
} as const;

export type DrinkId = keyof typeof DRINKS;

/** The full pool custom mixes draw from (every combination gets one). */
export const DRINK_POOL = Object.keys(DRINKS) as DrinkId[];
