import { useEffect, useRef } from "react";
import { ME, FACTS } from "../data/hireMe";

interface HireMeProps {
  open: boolean;
  konami: boolean;
  onClose: () => void;
}

/**
 * The "Why hire me" easter-egg panel. A polished modal of real fun facts about
 * Thomass Muir, with links to his portfolio and Learners. Reached via the
 * Konami code, a triple-click on the logo, or the visible banner link.
 */
export function HireMe({ open, konami, onClose }: HireMeProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="hireme" role="dialog" aria-modal="true" aria-labelledby="hireme-title">
      <div className="hireme__scrim" onClick={onClose} />
      <div className="hireme__panel">
        <button ref={closeRef} className="hireme__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="hireme__head">
          <span className="hireme__kicker">
            {konami ? "↑↑↓↓←→←→ B A · you found it" : "🍸 you found an easter egg"}
          </span>
          <h2 id="hireme-title" className="hireme__title">
            Why hire <span>{ME.name}</span>?
          </h2>
          <p className="hireme__sub">{ME.tagline} Here's the honest pour:</p>
        </div>

        <ul className="hireme__facts">
          {FACTS.map((f) => (
            <li key={f.emoji} className="hireme__fact">
              <span className="hireme__fact-emoji" aria-hidden="true">{f.emoji}</span>
              <span>{f.long}</span>
            </li>
          ))}
        </ul>

        <div className="hireme__actions">
          <a className="btn btn--primary" href={ME.site} target="_blank" rel="noopener noreferrer">
            See the portfolio →
          </a>
          <a className="btn btn--ghost" href={ME.learners} target="_blank" rel="noopener noreferrer">
            About Learners
          </a>
        </div>
        <p className="hireme__foot">
          {ME.location} · Available now · Not affiliated with Learners (yet 😉)
        </p>
      </div>
    </div>
  );
}
