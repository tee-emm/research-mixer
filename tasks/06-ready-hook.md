# 06 · `useGlassReady` — gate glass init until library + page are sampled

**Phase:** Wrap · **Depends on:** 02 · **Blocks:** 04, 05

## Goal

Provide a single hook that returns `true` only when:

1. `window.__liquidGlassReady === true` (vendor scripts loaded), AND
2. The document has finished its first paint (so html2canvas can sample a
   meaningful background), AND
3. WebGL is actually available in this browser.

## File

Create `src/hooks/useGlassReady.ts`.

## Signature

```ts
export function useGlassReady(): {
  ready: boolean;
  /** True when the user/browser explicitly cannot or should not run WebGL glass. */
  fallback: boolean;
  reason?: "no-webgl" | "reduced-motion" | "library-failed";
};
```

## Implementation notes

- WebGL check: try `document.createElement("canvas").getContext("webgl2") ||
  ...getContext("webgl")`. If null → `fallback: true, reason: "no-webgl"`.
- Reduced motion: respect `matchMedia("(prefers-reduced-motion: reduce)")`.
  If true → `fallback: true, reason: "reduced-motion"`. Subscribe to changes.
- Library presence: poll `window.__liquidGlassReady` on `requestAnimationFrame`
  for up to 3 seconds; after that, give up with
  `fallback: true, reason: "library-failed"`.
- First paint: wrap the initial check in two nested `requestAnimationFrame`
  calls so html2canvas's later sampling sees real CSS.

The hook must be safe to call from any number of components — internally
memoize the WebGL/reduced-motion result at module scope.

## Wiring

`GlassSurface` and `GlassButton` MUST consult this hook. When
`fallback === true`, they render the host `<div>` and the children but skip
the WebGL init entirely — the host should fall back to a CSS-only glassy
look (frosted backdrop + soft border). Add a `.glass-surface--fallback` class
in `globals.css` that delivers this look using `backdrop-filter: blur(14px)
saturate(1.2)` and a subtle gradient.

## Acceptance checks

- In DevTools, set `prefers-reduced-motion: reduce` → all glass surfaces in
  the app fall back to CSS. No WebGL canvases are created.
- Block `/vendor/liquid-glass/container.js` from loading (DevTools
  Network → Block request URL) → the page still renders with fallback look
  after ~3 seconds.
- In a healthy session, `ready === true` within one frame after mount.

## Do NOT

- Do not mount glass on the server. The Vite app is CSR-only, so just guard
  every `window` access with `typeof window !== "undefined"` anyway for
  future safety.
