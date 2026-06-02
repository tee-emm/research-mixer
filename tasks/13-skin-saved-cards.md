# 13 · Saved-cards shelf items → glass surfaces

**Phase:** Apply · **Depends on:** 04, 06

## Goal

Each saved card preview in the shelf becomes a small glass pill so the
shelf reads as a row of bookmarks.

## File

`src/components/SavedCards.tsx`

## Implementation

1. Wrap each `<li className="saved__item">` in a `<GlassSurface
   type="rounded" borderRadius={16} tintOpacity={0.2}>`.
2. The remove button (`✕`) stays a normal `<button>` for keyboard
   semantics. It sits in the children layer.
3. The shelf container itself (`.saved`) stays a flat panel so the items
   contrast against it.
4. If the saved list is empty, no glass — just the existing copy.

## Acceptance checks

- Save two or three different cards. Shelf renders a tidy row/grid of
  small glass pills, each showing emoji + title + badge text.
- Remove (✕) still works. The element unmounts cleanly (no orphan canvas
  in the DOM).
- Mobile: grid collapses to one column, surfaces resize.
