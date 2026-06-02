# 17 · Performance: throttling, instance cap, lazy init

**Phase:** Polish · **Depends on:** all Apply tasks

## Goal

A dozen+ glass surfaces × WebGL × page-sampling can hit framerate hard on
low-end devices. Add three defensive measures.

## Steps

1. **Lazy init for off-screen surfaces.** In `GlassSurface`, defer the
   `new window.Container(...)` call until the host enters the viewport.
   Use `IntersectionObserver` with `rootMargin: "200px"` so it warms up
   just before being seen. Until then, the host renders the CSS-only
   fallback (already styled from task 06).
2. **Render throttle.** Each glass instance's `render()` should not fire
   more than ~60Hz. The library already uses rAF internally; the risk is
   our `updateSizeFromDOM()` + `render()` chains in task 15. Coalesce
   those into a single rAF batch keyed by instance id.
3. **Instance cap with graceful downgrade.** If more than 24
   `Container.instances` are alive, new `GlassSurface` mounts skip WebGL
   init and use the CSS fallback. (Saved-cards shelf is the realistic
   threat — a user could save 50 cards.)
4. **Mobile heuristic.** On viewports narrower than 600px, halve
   `glassControls.blurRadius`. **Timing matters:** `blurRadius` is baked at
   each instance's `setupShader` and is NOT live-updatable (see
   [00-library-facts.md](00-library-facts.md)). So set
   `window.glassControls.blurRadius` at the very top of `main.tsx` — before
   `ReactDOM.createRoot(...).render(...)` — based on the initial viewport
   width. If the viewport later crosses the 600px boundary, the only way to
   apply the new blur to existing instances is to rebuild them; for v1 it is
   acceptable to set blur once at startup and not react to live resize across
   that boundary (document this).

## Acceptance checks

- Scroll the page on mobile and observe Performance panel: no sustained
  frames > 16ms during normal interaction.
- Save 30 cards: the shelf renders, the 25th+ items use the fallback look
  (visually nearly identical), no jank on mount.
- Disable JS profiler and just *feel* it. The page should still be
  buttery on a recent mid-range phone emulation.

## Do NOT

- Do not pre-emptively destroy and re-create instances. Reuse them.
