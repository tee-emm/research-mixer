# 15 · Re-sample the page background on layout changes

**Phase:** Polish · **Depends on:** 04, 11

## Goal

The library samples the page via `html2canvas` once at construction. When
the layout changes (a card deals in, a vibe colour changes, the user
scrolls, the saved shelf grows), the sample becomes stale and the
refraction "lags" the visual truth.

## File

Create `src/hooks/useGlassResample.ts`. Wire it from `App.tsx`.

## Behaviour

- Expose a `resampleAll()` function that iterates `window.Container.instances`
  and calls `inst.updateSizeFromDOM()` followed by `inst.render?.()`. If the
  library has a higher-level "recapture page" hook, prefer that — check
  upstream source before reinventing.
- Trigger `resampleAll()` on:
  - Every successful `mix()` (after the result card mounts).
  - Every change of `mixer.vibeId`.
  - Every `saveCurrent`/`removeSaved`.
  - `window` resize, debounced 150ms.
  - `scrollend` (with fallback to debounced `scroll`).
- Wrap the call in `requestIdleCallback` when available so it never blocks
  user input.

## Acceptance checks

- After clicking Mix, the result card's glass clearly refracts the *new*
  rendered card (not the stale empty state).
- Scrolling the page does not produce smear/ghost artefacts.
- Console: no `Failed to execute 'getImageData'` or html2canvas errors.

## Do NOT

- Do not resample inside React render. Resample is a side effect; it lives
  in effects + event listeners.
- Do not resample on every keystroke or `mousemove`. That's a perf trap.
