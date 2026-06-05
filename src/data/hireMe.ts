/**
 * The "why hire me" content for the easter eggs — all real, drawn from
 * thomassmuir.com. This whole app is Thomass Muir's job application to
 * Learners (joinlearners.com), vibe-coded for fun.
 */

export const ME = {
  name: "Thomass Muir",
  role: "Designer & storyteller",
  site: "https://www.thomassmuir.com/",
  learners: "https://joinlearners.com/",
  location: "Toronto, Canada",
  tagline: "A vibe-coded job application for Learners.",
};

export interface Fact {
  emoji: string;
  /** Short headline shown in toasts. */
  short: string;
  /** Fuller line shown in the modal. */
  long: string;
}

export const FACTS: Fact[] = [
  {
    emoji: "🍸",
    short: "The cocktail theme isn't an accident.",
    long: "The cocktail theme isn't an accident — I interned at LCBO|next, Ontario's liquor board, where I ran 15+ user interviews. I know my way around a drinks menu and a research plan.",
  },
  {
    emoji: "🔬",
    short: "Real UX research in the wild.",
    long: "I've done user research at LCBO|next and the City of Toronto — making municipal services faster, friendlier, and more human.",
  },
  {
    emoji: "🎓",
    short: "Waterloo: Global Business & Digital Arts.",
    long: "University of Waterloo grad in Global Business & Digital Arts — a business brain with a designer's hands. I like the seam where strategy meets craft.",
  },
  {
    emoji: "✍️",
    short: "I'm a storyteller first.",
    long: "I believe a great design is worth a thousand stories — which is exactly what a research community runs on: turning findings into stories people remember.",
  },
  {
    emoji: "🌶️",
    short: "My recipe = ingenuity, vibrancy, levity.",
    long: "My design recipe: a generous amount of ingenuity, a touch of vibrancy, and a hint of levity. (Sound like the app you're using right now?)",
  },
  {
    emoji: "🌍",
    short: "I made the world my classroom.",
    long: "I once made the world my classroom — an experiential learning project across India (Explorate). I'm happiest learning by doing.",
  },
  {
    emoji: "🛠️",
    short: "This is a vibe-coded prototype.",
    long: "I designed and built this in a burst of vibe-coding — the research metaphors, the cocktail engine, the liquid-glass UI, all of it. I ship.",
  },
  {
    emoji: "📍",
    short: "Toronto-based and available.",
    long: "I'm Toronto-based and available for new opportunities. Learners, I'm one email away — let's make better research conversations together.",
  },
];
