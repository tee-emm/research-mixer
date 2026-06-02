# 10 · Mix CTA → `<GlassButton type="pill">`

**Phase:** Apply · **Depends on:** 05, 06

## Goal

The "🍸 Mix my card" CTA becomes a hero `pill`-shaped glass button. It is
the loudest glass element on the page.

## File

`src/components/MixerControls.tsx`

## Implementation

1. Replace the existing `<button class="btn btn--primary btn--mix">` with
   `<GlassButton type="pill" size={20} tintOpacity={0.5} text={…}
   onClick={onMix} ariaLabel={…} />`.
2. While `isMixing === true`, swap `text` to "Mixing…" and pass
   `disabled={true}`. The shaker emoji animation can stay as a sibling
   element absolutely positioned next to the text — or omit it (the WebGL
   refraction itself signals "mixing"). Decide visually; prefer the cleaner
   option.
3. Apply the highest `tintOpacity` of any surface in the app — this button
   should feel like the gold/orange Apple Pay confirmation pill.
4. Keep the sticky floating container (`.mix-action`) and its frosted
   backdrop — the glass button sits inside it.

## Acceptance checks

- Click triggers the existing mix flow; result card animates in.
- Disabled state during mixing: visibly muted, not focusable, no clicks.
- `Tab` + `Enter`/`Space` work end-to-end.
- Reduced motion → the button falls back to the CSS-only glassy look but
  the orange gradient/shape is preserved.

## Do NOT

- Do not lose the `isMixing` shaker affordance entirely without confirming
  the result card's deal-in animation is enough on its own.
