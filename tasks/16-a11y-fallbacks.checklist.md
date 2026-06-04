# Task 16 Accessibility + Fallback Checklist

Status: pass after corrective patch.

## Focus Order

- Pass: skip link is first in DOM order and points to `#main-mixer`.
- Pass: ingredient chips remain real `<button role="radio">` controls inside
  `role="radiogroup"`.
- Pass: Vibe Dial remains a native range input followed by real tick buttons.
- Pass: Mix, Copy, Share, and Save expose keyboard activation in both WebGL and
  CSS fallback paths.
- Pass: saved-card remove buttons and Build Notes summary remain native controls.

## Focus Visibility

- Pass: global `:focus-visible` ring is 3px in `--vibe-accent`.
- Pass: decorative `GlassSurface` hosts do not receive `tabindex`.
- Pass: WebGL `GlassButton` elements receive a matching focus ring through
  `.glass-container:focus-visible`; fallback buttons use the global ring.

## ARIA

- Pass: chips expose `aria-checked` and are grouped by the section label.
- Pass: Mix has an accessible name in WebGL, loading, disabled, and fallback
  states.
- Pass: toast zone uses `role="status"` and `aria-live="polite"`.
- Pass: disabled glass buttons are removed from tab order in WebGL mode and are
  native-disabled in fallback mode.

## Reduced Motion / Fallback

- Pass: `useGlassReady` skips WebGL when `prefers-reduced-motion: reduce` is
  active.
- Pass: glass surfaces render CSS frosted fallback while off-screen, before the
  shader is ready, when WebGL is unavailable, or when the instance cap is hit.
- Pass: global reduced-motion media query collapses keyframe animations and
  transitions.

## Contrast

Measured against the closest CSS fallback surface colors, which are the
readability baseline when refraction is unavailable.

- Pass: card title `#2c2422` on `#fffdf8`: 14.94:1.
- Pass: badge kicker `#6b5f59` on `#fef1ea`: 5.47:1.
- Pass: chip blurb `#6b5f59` on `#f7efe1`: 5.40:1.
- Pass: selected chip blurb `#6b5f59` on `#fbe3d6`: 5.01:1.

## Notes

- The instance cap is 16. Browser smoke testing showed Chromium begins losing
  old WebGL contexts when every chip owns a context and the result card mounts.
  Selected chips keep WebGL refraction; unselected chips and overflow surfaces
  use the same CSS frosted fallback so the aesthetic remains intact without
  context-loss warnings.
