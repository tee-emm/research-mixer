import { GlassSurface } from "./glass/GlassSurface";

/** App masthead — sets the "design conference tool" tone. */
export function Header() {
  return (
    <header className="masthead">
      <GlassSurface
        type="rounded"
        borderRadius={32}
        tintOpacity={0.22}
        className="masthead__tablet"
      >
        <div className="masthead__brand">
          <span className="masthead__mark" aria-hidden="true">
            🍸
          </span>
          <span className="masthead__wordmark">
            Research <span>Mixer</span>
          </span>
        </div>
        <p className="masthead__tagline">
          Better conversations, on tap. Mix a card for your next breakout, coffee
          chat, or mentorship session.
        </p>
      </GlassSurface>
    </header>
  );
}
