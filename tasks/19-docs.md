# 19 · Document the glass layer

**Phase:** Verify · **Depends on:** 18

## Goal

Update the project's user-facing documentation so a future maintainer can
understand the glass integration without reading every commit.

## Files

- `README.md`
- `src/components/BuildNotes.tsx`

## README updates

1. Under "Project structure", add the new directories and files:
   ```
   public/vendor/
     liquid-glass/   container.js, button.js, glass.css, LICENSE
     html2canvas/    html2canvas.min.js, LICENSE
   src/components/glass/
     GlassSurface.tsx, GlassButton.tsx
   src/hooks/
     useGlassReady.ts, useGlassResample.ts
   src/lib/glassPresets.ts
   src/types/liquid-glass.d.ts
   ```
2. Add a new section **"Glass layer"** below "Designed-in seams":
   - One paragraph on *why* glass: the design language pairs the warm
     analog mixer metaphor with a cool refractive surface — tactile but
     never childish.
   - One paragraph on *how it's wired*: `<GlassSurface>` and
     `<GlassButton>` wrappers, the ambient types in `src/types/`, vendored
     library in `public/vendor/`, vibe-aware presets in
     `lib/glassPresets.ts`.
   - One paragraph on *how to swap it out*: replace `<GlassSurface>` with a
     CSS-only `<div>`; delete `public/vendor/`. The data layer and
     generator are untouched.
3. Bump browser support note: WebGL is now required for the full
   experience; CSS fallback is automatic.

## BuildNotes updates

In `src/components/BuildNotes.tsx`, add a third column (or extend the
"Under the hood" column) with:

- **Glass layer.** Apple Liquid Glass-inspired refractive surfaces from
  `dashersw/liquid-glass-js`, vendored under `public/vendor/`. Wrapped in
  thin React components so accessibility lives in real DOM nodes;
  decorative refraction lives in the GL canvas.
- **Vibe presets** flow into `window.glassControls` so the whole page's
  glass shifts character with the dial.

Keep the section's word count balanced with the other two columns.

## Acceptance checks

- `README.md` renders cleanly on GitHub preview (manual eyeball, since no
  CI yet).
- The Build Notes `<details>` open and visually balance across three
  columns at desktop, collapse to one column on mobile.
- `npm run build` still green.
