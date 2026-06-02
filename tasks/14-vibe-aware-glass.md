# 14 · Vibe-aware global glass tuning

**Phase:** Polish · **Depends on:** 09, 11

## Goal

When the active vibe changes (Warm → Direct → Playful → Strategic → Spicy),
update `window.glassControls` so the whole page's glass shifts in
character: warmer/spicier vibes get more rim and tint; direct/strategic
vibes get less.

## File

Create `src/lib/glassPresets.ts`. Wire it from `App.tsx`.

## Presets

Implement a record keyed by `VibeId`:

```ts
import type { VibeId } from "./types";

interface GlassPreset {
  edgeIntensity: number;
  rimIntensity: number;
  baseIntensity: number;
  blurRadius: number;
  tintOpacity: number;
}

export const GLASS_PRESETS: Record<VibeId, GlassPreset> = {
  warm:      { edgeIntensity: 0.020, rimIntensity: 0.08, baseIntensity: 0.018, blurRadius: 6.5, tintOpacity: 0.24 },
  direct:    { edgeIntensity: 0.018, rimIntensity: 0.06, baseIntensity: 0.012, blurRadius: 5.5, tintOpacity: 0.18 },
  playful:   { edgeIntensity: 0.026, rimIntensity: 0.10, baseIntensity: 0.024, blurRadius: 7.5, tintOpacity: 0.28 },
  strategic: { edgeIntensity: 0.016, rimIntensity: 0.05, baseIntensity: 0.010, blurRadius: 5.0, tintOpacity: 0.16 },
  spicy:     { edgeIntensity: 0.030, rimIntensity: 0.12, baseIntensity: 0.028, blurRadius: 8.0, tintOpacity: 0.34 },
};
```

## Wiring

In `App.tsx` (or a new `useGlassPreset(vibeId)` hook), watch `mixer.vibeId`
and on change:

1. Merge the preset into `window.glassControls` (so any *future* instances
   pick it up at construction).
2. For each `window.Container.instances` entry, push the new uniforms live via
   the canonical `applyGlass(instance, preset)` helper in
   [00-library-facts.md](00-library-facts.md). The uniform loc names
   (`edgeIntensityLoc`, `rimIntensityLoc`, `baseIntensityLoc`,
   `tintOpacityLoc`) are confirmed against source.
3. The helper already calls `instance.render?.()`.

**`blurRadius` cannot be changed live** — the shader reads it once at
`setupShader` (confirmed in 00-library-facts.md). So either:
- drop `blurRadius` from the live preset push (keep it identical across vibes),
  OR
- set the desired baseline `blurRadius` in `window.glassControls` **before any
  instance is constructed** (top of `main.tsx`) and treat it as fixed.
Pick one and document it; do not push `blurRadiusLoc` and assume it works
without verifying it visibly changes output.

Keep this code in **one** module so it's easy to delete if we ever swap
libraries.

## Acceptance checks

- Toggling the Vibe Dial visibly tunes the refraction across the whole page
  (not just the dial card).
- Performance: rapid scrubbing doesn't tank framerate. If it does, debounce
  the apply step to 50ms.

## Do NOT

- Do not call `render()` if the instance has no GL refs (fallback mode).
