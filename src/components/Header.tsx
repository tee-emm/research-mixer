import { GlassSurface } from "./glass/GlassSurface";

/** App masthead — Learners aesthetic: bold Syne wordmark, lime highlight, glass tablet. */
export function Header() {
  return (
    <header className="masthead">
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
