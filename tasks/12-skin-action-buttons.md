# 12 · Copy / Share / Save action buttons

**Phase:** Apply · **Depends on:** 05, 11

## Goal

The three actions under the result card (Copy, Share, Save) become small
`pill` glass buttons that match the result card's tone.

## File

`src/components/ResultCard.tsx`

## Implementation

1. Replace each `<button class="btn btn--ghost">` with `<GlassButton
   type="pill" size={15} tintOpacity={0.22} text="📋 Copy card" />` etc.
2. For the Save button, pass `tintOpacity={0.4}` when `isSaved === true` so
   it visually settles into a "filled" state.
3. The text-only path (task 05 option 1) is the right one here.
4. The toast (`.toast`) under the buttons remains a flat element — it's a
   short-lived status pill, glass would feel fussy.

## Acceptance checks

- Each action button has a visible glass refraction.
- Disabled "✓ Saved" state is visibly different and not focusable.
- Buttons wrap responsively (`flex-wrap` already on
  `.result__actions`).
- All three callbacks fire (`copyText`, `shareCard`, `saveCurrent`).
