import { useCallback, useEffect, useRef, useState } from "react";
import { ME } from "../data/hireMe";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

/**
 * Manages the app's easter eggs. Returns whether the "Why hire me" panel is
 * open, plus handlers for the discoverable triggers:
 *   - Konami code (↑↑↓↓←→←→ B A)
 *   - Triple-clicking the masthead logo
 *   - The visible "psst, why hire me?" link
 * Also prints a styled console greeting on first mount.
 */
export function useEasterEggs() {
  const [hireMeOpen, setHireMeOpen] = useState(false);
  const [konamiHit, setKonamiHit] = useState(false);
  const seq = useRef<string[]>([]);
  const logoClicks = useRef(0);
  const logoTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const openHireMe = useCallback((viaKonami = false) => {
    setKonamiHit(viaKonami);
    setHireMeOpen(true);
  }, []);
  const closeHireMe = useCallback(() => setHireMeOpen(false), []);

  /** Call on each masthead-logo click; opens the panel on the 3rd quick click. */
  const onLogoClick = useCallback(() => {
    logoClicks.current += 1;
    clearTimeout(logoTimer.current);
    logoTimer.current = setTimeout(() => (logoClicks.current = 0), 800);
    if (logoClicks.current >= 3) {
      logoClicks.current = 0;
      openHireMe(false);
    }
  }, [openHireMe]);

  // Konami listener
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      seq.current = [...seq.current, key].slice(-KONAMI.length);
      if (KONAMI.every((k, i) => seq.current[i] === k)) {
        seq.current = [];
        openHireMe(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openHireMe]);

  // Styled console greeting (a console easter egg of its own)
  useEffect(() => {
    const big = "font:700 16px/1.4 system-ui;color:#0d0c0b;background:#c8f036;padding:6px 10px;border-radius:6px";
    const soft = "color:#4a4540;font:400 12px/1.5 system-ui";
    // eslint-disable-next-line no-console
    console.log("%c🍸 Research Mixer — a vibe-coded job application", big);
    // eslint-disable-next-line no-console
    console.log(
      `%cBuilt by ${ME.name} for Learners.\n• Portfolio: ${ME.site}\n• Learners: ${ME.learners}\n\nPsst — try the Konami code (↑↑↓↓←→←→ B A), or triple-click the 🍸 logo.`,
      soft,
    );
  }, []);

  return { hireMeOpen, konamiHit, openHireMe, closeHireMe, onLogoClick };
}
