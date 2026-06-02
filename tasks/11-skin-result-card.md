# 11 · Result card + lanyard badge become glass surfaces

**Phase:** Apply · **Depends on:** 04, 06

## Goal

The two centrepieces of the app — the conversation card and the "Ask me
about…" lanyard badge — become refractive glass surfaces.

## Files

- `src/components/ResultCard.tsx`
- `src/components/Badge.tsx`

## Conversation card

1. Wrap `<article className="conversation-card">` body in a `<GlassSurface
   type="rounded" borderRadius={22} tintOpacity={0.22}>`.
2. Keep the existing `border-top: 5px solid var(--vibe-accent)` accent on
   the host wrapper. Confirm visually that the accent stripe still reads
   over the glass.
3. The internal lines (`.card-line`) stay flat — they're the readable copy.

## Lanyard badge

1. Wrap `.badge` content in a `<GlassSurface type="rounded" borderRadius={16}
   tintOpacity={0.4}>`. The badge is the densest tint in the app, so
   numbers go higher here.
2. The perforated top strip (`.badge::before`) and lanyard notch
   (`.badge__notch`) are decorative children — they must render *above* the
   glass canvas, so move them into the surface's `children` layer with
   `position: absolute` and explicit `z-index: 2`.
3. The badge typography ("ASK ME ABOUT" kicker, the topic display line)
   keeps its current Fraunces styling.

## Empty deck

The empty-state shuffle deck (`.deck`) stays as CSS only. Do not wrap it in
glass — it's already a stylised affordance.

## Acceptance checks

- After clicking Mix, the result card deals in with the existing animation
  AND has a visible glass refraction.
- Badge clearly reads as a lanyard: top strip, refraction, and topic
  visible at desktop and mobile widths.
- Copy/Share/Save buttons still function (those are converted in task 12).
- Text inside both surfaces is at AA contrast against the refracted
  background. If anything dips below, raise the surface's own tint slightly
  (do not weaken the page background).

## Do NOT

- Do not nest a `GlassSurface` inside another `GlassSurface` unless using
  `Container.addChild` semantics (and we're not — that's a nested-glass
  feature we can revisit later). Adjacent surfaces are fine.
