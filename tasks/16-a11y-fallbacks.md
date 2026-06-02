# 16 · Accessibility + reduced-motion fallbacks

**Phase:** Polish · **Depends on:** 06, all Apply tasks

## Goal

Make sure the glass layer never degrades a11y. The DOM-level semantics
defined in the original components stay intact, and users who opt out of
motion or lack WebGL still get a polished, fully-usable UI.

## Checks to add and verify

1. **Focus order.** Tab through the entire page. Confirm order: skip-link
   (add one if missing — `<a class="sr-only-focusable" href="#main">Skip
   to mixer</a>` at the top of `App.tsx`) → mood chips → goal chips →
   setting chips → vibe dial → Mix CTA → Copy → Share → Save → Saved
   items → Build Notes summary.
2. **Focus visibility.** Every focusable element shows a visible 3px ring in
   `--vibe-accent`. Glass surfaces themselves are not focusable.
3. **ARIA.** Chips remain `role="radio"` inside `role="radiogroup"`. Mix
   button has an accessible name even if `text` is dropped during loading.
   Toasts use `role="status"` + `aria-live="polite"` (already in place).
4. **Reduced motion.** With `prefers-reduced-motion: reduce`, ALL glass
   surfaces fall back to the CSS-only frosted look, ALL keyframe animations
   are reduced to a 1ms duration (already in `globals.css`), and the
   shaker/deck animations don't run.
5. **Colour contrast.** Use a contrast checker (or DevTools' "Inspect →
   Accessibility → Contrast ratio") on:
   - Card title over the result card's glass refraction.
   - Badge kicker ("ASK ME ABOUT") over the badge glass.
   - Chip blurb text over chip glass (selected and unselected).
   - Target AA at minimum (4.5:1 for body, 3:1 for ≥18pt).
   - If anything fails, raise the tint of that surface (don't darken the
     page background).
6. **No information conveyed by glass alone.** The vibe accent on chips is
   redundant with `aria-checked`. The mix button's disabled state has both
   `aria-disabled` and visible muting. Verify both for every interactive
   element.

## Deliverable

A short checklist file `tasks/16-a11y-fallbacks.checklist.md` (created by
the agent during this task) recording results: pass/fail per check + the
contrast ratios measured. Required to pass task 18.
