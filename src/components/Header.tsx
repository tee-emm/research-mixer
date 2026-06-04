import { GlassSurface } from "./glass/GlassSurface";
import { MastheadStickers } from "./Stickers";

/** App masthead — Learners aesthetic: bold Outfit wordmark, lime highlight, glass tablet, stickers. */
export function Header() {
  return (
    <header className="masthead">
      <MastheadStickers />
      <GlassSurface
        type="rounded"
        borderRadius={24}
        tintOpacity={0.06}
        className="masthead__tablet"
      >
        <div className="masthead__brand">
          <span className="masthead__mark" aria-hidden="true">🍸</span>
          <span className="masthead__wordmark">
            Research <span>Mixer</span>
          </span>
        </div>
        <p className="masthead__tagline">
          Better conversations, on tap. Mix a card for your next breakout,
          coffee chat, or mentorship session.
        </p>
      </GlassSurface>
    </header>
  );
}
