# 09 · Convert the Vibe Dial container to a glass shell

**Phase:** Apply · **Depends on:** 04, 06

## Goal

The Vibe Dial card becomes a glass `rounded` surface whose tint colour
tracks the active vibe accent in real time. The native range input stays
fully functional and accessible underneath.

## Files

- `src/components/VibeDial.tsx`
- `src/styles/globals.css`

## Implementation

1. Wrap the inner of `<section className="vibe-dial">` in a `<GlassSurface
   type="rounded" borderRadius={22} tintOpacity={0.28}>`. Move the readout,
   range input, and tick row into the surface's children layer.
2. Get a ref to the surface (via `GlassSurfaceHandle`). In a `useEffect`
   that re-fires when `value` changes, derive a tint from the active vibe
   (e.g. 0.22 for warm/strategic, 0.34 for spicy) and apply it **live via the
   `tintOpacityLoc` uniform**, not `window.glassControls` (`tintOpacity` is
   not a glassControls key — see [00-library-facts.md](00-library-facts.md)):
   ```js
   const inst = handle.current?.instance;
   const r = inst?.gl_refs;
   if (r?.gl) { r.gl.uniform1f(r.tintOpacityLoc, tint); inst.render?.(); }
   ```
   Prefer routing this through the shared `applyGlass()` helper from task 14
   rather than duplicating uniform-pushing logic here.
3. The vibe ticks (the small pill buttons under the dial) should each be
   wrapped in a small `<GlassSurface type="pill" borderRadius={999}>` for
   the active tick only — inactive ticks stay flat to keep the row calm.
4. The range input itself stays as-is. Glass effects on `<input
   type="range">` thumbs don't work reliably; leave that pure CSS.

## Acceptance checks

- Drag the dial from Warm to Spicy: the surrounding glass tint warms up and
  becomes more saturated. No flicker, no console errors.
- Keyboard-only: focus the range input via `Tab`, use arrow keys to move
  the dial. Behaviour matches before.
- The accent colour token (`--vibe-accent`) and the glass tint stay in
  sync.

## Do NOT

- Do not rebuild the `Container` instance when the vibe changes. Reuse it
  and update uniforms.
