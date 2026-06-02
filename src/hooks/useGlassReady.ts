import { useEffect, useState } from "react";

type FallbackReason = "no-webgl" | "reduced-motion" | "library-failed";

interface GlassReadyResult {
  ready: boolean;
  /** True when the user/browser explicitly cannot or should not run WebGL glass. */
  fallback: boolean;
  reason?: FallbackReason;
}

/** Check WebGL availability once at module scope — doesn't depend on React lifecycle. */
function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

let _webglAvailable: boolean | null = null;
function getWebGLAvailable(): boolean {
  if (_webglAvailable === null) {
    _webglAvailable = detectWebGL();
  }
  return _webglAvailable;
}

/**
 * Returns `ready: true` when it is safe to construct Liquid Glass instances:
 *  1. window.__liquidGlassReady (scripts loaded + promoted to window)
 *  2. WebGL is available in this browser
 *  3. prefers-reduced-motion is NOT set
 *  4. The document has had at least one rAF (first paint happened)
 *
 * When `fallback: true`, components should render a CSS-only frosted surface
 * and skip WebGL init entirely.
 */
export function useGlassReady(): GlassReadyResult {
  const [result, setResult] = useState<GlassReadyResult>(() => ({
    ready: false,
    fallback: false,
  }));

  useEffect(() => {
    // Reduced motion check — respect OS setting immediately.
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mql.matches) {
      setResult({ ready: false, fallback: true, reason: "reduced-motion" });
      return;
    }

    // WebGL check.
    if (!getWebGLAvailable()) {
      setResult({ ready: false, fallback: true, reason: "no-webgl" });
      return;
    }

    // Library presence poll — give it up to 3 seconds.
    let rafId = 0;
    let attempts = 0;
    const MAX_ATTEMPTS = 180; // ~3s at 60fps

    function poll() {
      attempts++;
      if (window.__liquidGlassReady) {
        // Two nested rAFs to ensure first CSS paint has happened before
        // html2canvas samples the page.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setResult({ ready: true, fallback: false });
          });
        });
        return;
      }
      if (attempts >= MAX_ATTEMPTS) {
        setResult({ ready: false, fallback: true, reason: "library-failed" });
        return;
      }
      rafId = requestAnimationFrame(poll);
    }

    rafId = requestAnimationFrame(poll);

    // Also listen for reduced-motion changes at runtime.
    const onMqlChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        cancelAnimationFrame(rafId);
        setResult({ ready: false, fallback: true, reason: "reduced-motion" });
      }
    };
    mql.addEventListener("change", onMqlChange);

    return () => {
      cancelAnimationFrame(rafId);
      mql.removeEventListener("change", onMqlChange);
    };
  }, []);

  return result;
}
