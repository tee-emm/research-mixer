/**
 * "How this works" / Build notes. Explains the product concept and the
 * (intentional) technical seams. Implemented as a native <details>
 * for zero-JS accessibility.
 */
export function BuildNotes() {
  return (
    <section className="build-notes" aria-labelledby="notes-label">
      <details className="build-notes__details">
        <summary className="build-notes__summary">
          <span className="section-title" id="notes-label">
            🛠️ How this works · Build notes
          </span>
          <span className="build-notes__chevron" aria-hidden="true">
            ⌄
          </span>
        </summary>

        <div className="build-notes__content">
          <div className="build-notes__col">
            <h3>The idea</h3>
            <p>
              Networking as a UX researcher is awkward. Research Mixer turns the
              blank-page moment into a playful ritual: combine four{" "}
              <em>ingredients</em> and draw a card that gives you something real
              to say — plus an <strong>"Ask me about…"</strong> badge so people
              can find you.
            </p>
            <p>It leans on three metaphors at once:</p>
            <ul>
              <li>
                <strong>A cocktail mixer</strong> — you combine ingredients into a
                bespoke result.
              </li>
              <li>
                <strong>A card deck</strong> — every mix deals a tactile
                conversation card.
              </li>
              <li>
                <strong>An event badge</strong> — each card prints a shareable
                lanyard badge.
              </li>
            </ul>
          </div>

          <div className="build-notes__col">
            <h3>Under the hood</h3>
            <ul>
              <li>
                <strong>Local &amp; template-based.</strong> v1 generates cards
                entirely offline from reusable data objects — moods, goals,
                settings and vibes — so it's fast and predictable.
              </li>
              <li>
                <strong>API-ready.</strong> Generation hides behind a{" "}
                <code>CardGenerator</code> interface. Swapping the local
                generator for an AI endpoint is a one-line change.
              </li>
              <li>
                <strong>Save-ready.</strong> Saved cards persist on-device today
                through a small <code>CardStore</code> seam built to grow into
                synced, account-backed collections.
              </li>
              <li>
                <strong>Accessible by default.</strong> Real radio groups, a
                native range dial, skip link, visible focus rings, and
                reduced-motion fallbacks throughout.
              </li>
            </ul>
            <p className="build-notes__foot">
              1,080 base mixes · several variants each · 100% offline.
            </p>
          </div>

          <div className="build-notes__col">
            <h3>Glass layer</h3>
            <p>
              The surfaces — cards, chips, badge, and CTA — use{" "}
              <strong>Apple Liquid Glass-inspired</strong> WebGL refraction from{" "}
              <code>dashersw/liquid-glass-js</code>, vendored under{" "}
              <code>public/vendor/</code>.
            </p>
            <ul>
              <li>
                <strong>Semantics first.</strong> Glass is decorative; every
                interactive element is a real <code>&lt;button&gt;</code> or{" "}
                <code>role="radio"</code> beneath the canvas.
              </li>
              <li>
                <strong>Vibe-aware.</strong> The Vibe Dial pushes per-vibe{" "}
                <code>glassControls</code> presets to every surface's WebGL
                uniforms — Spicy gets more rim, Strategic gets less.
              </li>
              <li>
                <strong>Removable.</strong> Replace{" "}
                <code>&lt;GlassSurface&gt;</code> with a plain{" "}
                <code>&lt;div&gt;</code>; delete <code>public/vendor/</code>.
                The data layer and generator are untouched.
              </li>
              <li>
                <strong>Graceful fallback.</strong> Reduced-motion, no-WebGL, and
                instance-cap scenarios get a CSS frosted surface automatically.
              </li>
            </ul>
          </div>
        </div>
      </details>
    </section>
  );
}
