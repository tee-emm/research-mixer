# 04 · `<GlassSurface>` React wrapper around `Container`

**Phase:** Wrap · **Depends on:** 02, 03 · **Blocks:** 05, 06, 07–13

## Goal

A small, idiomatic React component that owns a `Container` instance, mounts
it into a DOM slot, exposes the instance via ref, and tears it down on
unmount. This is the foundation for every glass surface in the app.

## File

Create `src/components/glass/GlassSurface.tsx`.

## Props

```ts
interface GlassSurfaceProps {
  type?: "rounded" | "circle" | "pill";   // default "rounded"
  borderRadius?: number;                   // default 24
  tintOpacity?: number;                    // default 0.2
  className?: string;                      // applied to the host <div>
  style?: React.CSSProperties;
  children?: React.ReactNode;              // rendered on top of the glass element
  /** Called once the underlying Container is constructed. */
  onReady?: (instance: GlassContainerInstance) => void;
}
```

## Behaviour

1. Render a positioned host `<div ref={hostRef} className={...}>` plus
   `{children}` layered on top via absolute positioning (the children carry
   the real semantics; the glass is decorative).
2. In a `useEffect` that runs **once after** `window.__liquidGlassReady`
   is `true` (use the hook from task 06):
   - `const inst = new window.Container({ type, borderRadius, tintOpacity })`
   - Append `inst.element` as the first child of `hostRef.current`.
   - **Verify, don't assume, positioning.** Inspect `getComputedStyle(
     inst.element).position` after construction. The library positions its
     element from `getBoundingClientRect()`; only override to
     `position:absolute; inset:0` if that does not conflict. Adapt the host
     so the glass element tracks the host's box. (See the positioning caveat
     in [00-library-facts.md](00-library-facts.md).)
   - Save the instance in a ref and call `onReady?.(inst)`.
3. Cleanup: on unmount you MUST (a) remove `inst.element` from the DOM, AND
   (b) splice the instance out of `window.Container.instances` — the library
   has no `destroy()` and leaves stale entries otherwise, which leaks memory
   and breaks task 17's instance cap. Then null your ref.
4. Use a `ResizeObserver` on the host to call `inst.updateSizeFromDOM()`
   whenever the host resizes (debounced via `requestAnimationFrame`).
5. **`tintOpacity` is a per-instance field read at construction, NOT a
   `window.glassControls` value** (confirmed in 00-library-facts.md). To
   change it live without rebuilding, push the uniform directly:
   `inst.gl_refs.gl.uniform1f(inst.gl_refs.tintOpacityLoc, next)` then
   `inst.render?.()`. Guard for `inst.gl_refs` being absent (fallback mode or
   not-yet-initialised). If that proves unreliable in the task 04 smoke test,
   fall back to rebuilding the instance on `tintOpacity` change and note it.

## Imperative handle

Use `forwardRef` + `useImperativeHandle` to expose:

```ts
interface GlassSurfaceHandle {
  instance: GlassContainerInstance | null;
  rerender(): void;
}
```

## Styling

- The host `<div>` must be `position: relative; isolation: isolate;` so the
  glass canvas and the children compose correctly.
- Add a CSS class `.glass-surface` (declare it in `src/styles/globals.css`)
  that sets these baseline rules.
- Children wrapper: `position: relative; z-index: 1;` so they sit above the
  glass element.

## Acceptance checks

- Drop a single `<GlassSurface type="pill" style={{ width: 240, height: 60 }}>
  Hello</GlassSurface>` into `App.tsx` temporarily. Reload — you should see a
  glass pill with "Hello" on top.
- Unmount it (e.g. via a toggled state) and confirm in the DOM inspector
  that the glass canvas/element is removed cleanly.
- Resize the browser — the glass effect tracks the new size.
- Remove the temporary test surface before finishing.

## Do NOT

- Do not call `new window.Container` outside an effect.
- Do not put the children INSIDE `inst.element` — they live in a sibling
  layer so React reconciliation never fights the library's DOM.
