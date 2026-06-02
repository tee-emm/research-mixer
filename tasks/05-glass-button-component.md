# 05 · `<GlassButton>` React wrapper around `Button`

**Phase:** Wrap · **Depends on:** 04 · **Blocks:** 10, 12

## Goal

A button component that uses the upstream `Button` class (which extends
`Container` and renders its own `<button>` text overlay) but composes well
with React: keyboard, accessibility, and React event handling.

## File

Create `src/components/glass/GlassButton.tsx`.

## Props

```ts
interface GlassButtonProps {
  type?: "rounded" | "circle" | "pill";   // default "pill"
  size?: number;                           // font size; default 16
  tintOpacity?: number;                    // default 0.25
  warp?: boolean;                          // default false
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  onClick?: () => void;
  /**
   * The visible label. Either pass `children` for arbitrary React content
   * (rendered as an absolutely-positioned overlay), or pass `text` for the
   * upstream Button to render natively.
   */
  text?: string;
  children?: React.ReactNode;
}
```

## Behaviour decision

The upstream `Button` constructor takes `text` and renders that string
itself via a `.glass-button-text` overlay. You have two valid paths:

1. **Text-only path** (preferred for the Mix CTA and simple action
   buttons): pass `text`, do not pass `children`. The library handles the
   overlay; you only attach React's `onClick` to `inst.element` after
   mount.
2. **Rich-content path** (for chips with emoji + multi-line text): construct
   a `Container` (NOT a `Button`) via `<GlassSurface>` and put your own
   `<button>` element in `children`. Do not use `<GlassButton>` for that
   case.

Document both paths in a JSDoc comment at the top of the file.

## Implementation notes

- Use the same `__liquidGlassReady` gate as `GlassSurface`.
- Construct in `useEffect` once, append `inst.element` to the host.
- After construction, add native event listeners to `inst.element`:
  - `click` → call the latest `onClick` (use a ref to avoid stale closures).
  - `keydown` → trigger click on `Enter`/`Space`.
- Add `role="button"`, `tabIndex={0}`, and `aria-label` (or fall back to the
  text) to `inst.element`.
- Honour `disabled`: set `aria-disabled="true"`, `tabIndex={-1}`, and
  short-circuit the click listener.
- Provide an explicit visible focus ring via `inst.element:focus-visible` —
  add a `.glass-button:focus-visible` rule in `globals.css` matching the
  existing `--vibe-accent` token.

## Acceptance checks

- A test render of `<GlassButton text="Mix" onClick={() => alert(1)} />`
  shows a glass pill, clicks fire, `Tab` reaches it, `Enter` triggers click,
  focus ring is visible.
- `disabled` works: visually muted (50% opacity via a class), not in tab
  order, click does nothing.
- No console warnings about React keys, refs, or unmount cleanup.

## Do NOT

- Do not duplicate event listeners on remount — clean them up in the
  effect's return.
- Do not render `children` alongside a `text` prop. Throw a dev-only
  `console.warn` if both are passed.
