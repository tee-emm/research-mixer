import { useCallback, useEffect, useRef } from "react";

let pendingRaf = 0;

/** Call `updateSizeFromDOM + render` on all live instances in one rAF batch. */
function resampleAll(): void {
  if (!window.Container?.instances?.length) return;
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void })
    .requestIdleCallback;

  const run = () => {
    cancelAnimationFrame(pendingRaf);
    requestAnimationFrame(() => {
      window.Container.instances.forEach((inst) => {
        inst.updateSizeFromDOM();
      });
      pendingRaf = requestAnimationFrame(() => {
        window.Container.instances.forEach((inst) => inst.render?.());
      });
    });
  };

  if (idle) {
    idle(run);
  } else {
    run();
  }
}

/**
 * Wire up automatic resampling of all glass surfaces when the layout changes.
 * Pass the mixer state values that trigger resampling; the hook subscribes to
 * resize and scroll events internally.
 *
 * Call `triggerResample()` from your event handlers for ad-hoc triggers
 * (e.g. after a card mounts).
 */
export function useGlassResample(deps: unknown[]): { triggerResample(): void } {
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const triggerResample = useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(resampleAll, 80);
  }, []);

  // Resample when the deps change (vibe, card, saved list etc.).
  useEffect(() => {
    triggerResample();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Resize (debounced 150ms).
  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resampleAll, 150);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => { window.removeEventListener("resize", onResize); clearTimeout(resizeTimer); };
  }, []);

  // Scroll (use scrollend where available, with debounced scroll fallback).
  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(resampleAll, 150);
    };
    const onScrollEnd = () => {
      clearTimeout(scrollTimer);
      resampleAll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      clearTimeout(scrollTimer);
    };
  }, []);

  return { triggerResample };
}
