# 00 · Library facts (verified against source) — READ FIRST

These are confirmed against the actual `container.js` / `button.js` source on
`dashersw/liquid-glass-js@main` (not the README, which is inaccurate in
places). Every other task assumes these facts. If the vendored source you pull
in task 01 disagrees with anything here, STOP and reconcile before continuing.

## Global exposure — THE big gotcha

`container.js` and `button.js` declare **bare classes** in classic-script
scope:

```js
class Container { static instances = []; /* ... */ }
class Button extends Container { /* ... */ }
```

Neither file assigns `window.Container` or `window.Button`. A top-level
`class` is a *lexical* global, not a property of `window`. An ES-module
(everything under `src/`) cannot reliably reach it by bare name through the
bundler either.

**Therefore the index.html boot script MUST explicitly promote them:**

```html
<script src="/vendor/html2canvas/html2canvas.min.js"></script>
<script src="/vendor/liquid-glass/container.js"></script>
<script src="/vendor/liquid-glass/button.js"></script>
<script>
  // container.js/button.js declare bare classes; promote to window so the
  // ESM React app can reach them as window.Container / window.Button.
  window.Container = Container;
  window.Button = Button;
  window.__liquidGlassReady =
    typeof window.Container === "function" &&
    typeof window.Button === "function" &&
    typeof window.html2canvas === "function";
</script>
```

(`html2canvas` UMD build *does* set `window.html2canvas` itself.)

After this promotion, `window.Container` / `window.Button` and the task 03
ambient types are correct.

## Constructor options (both classes)

- `Container({ borderRadius = 48, type = "rounded", tintOpacity = 0.2 })`
- `Button({ text = "Button", size = 48, onClick = null, type, warp, tintOpacity, borderRadius })`
- `type ∈ { "rounded", "circle", "pill" }`

## Instance surface (confirmed)

- `instance.element` — a `<div>` the library creates and renders into.
- `Container.instances` — static array; every instance pushes itself.
- `instance.addChild(child)` / `removeChild(child)` — manage `this.children`.
- `instance.updateSizeFromDOM()` — re-reads `getBoundingClientRect()` inside a
  `requestAnimationFrame`.
- `instance.render` — **assigned later, inside `startRenderLoop`**, so it may
  be `undefined` for a tick after construction. Always call as
  `instance.render?.()`.
- `instance.gl_refs` — present once WebGL initialised; see uniforms below.
- **No `destroy()`/cleanup method exists.** On unmount, detach
  `instance.element` from the DOM, splice it out of `Container.instances`
  yourself, and null your ref. (Leaving stale entries in `instances` will leak
  and will break the instance-cap logic in task 17.)

## `window.glassControls` — read ONCE at shader setup, with `?.` + defaults

`setupShader` reads these nine, each `window.glassControls?.X || <default>`:

| property        | default |
| --------------- | ------- |
| `blurRadius`    | 5.0     |
| `edgeIntensity` | 0.01    |
| `rimIntensity`  | 0.05    |
| `baseIntensity` | 0.01    |
| `edgeDistance`  | 0.15    |
| `rimDistance`   | 0.8     |
| `baseDistance`  | 0.1     |
| `cornerBoost`   | 0.02    |
| `rippleEffect`  | 0.1     |

**Consequences:**

- Values in `window.glassControls` only take effect for instances constructed
  **after** they are set. To change them *live* on an existing instance you
  must push the uniform yourself (see below) — mutating `glassControls` alone
  does nothing to already-built instances.
- `blurRadius` in particular is baked at setup. Per-vibe blur changes (tasks
  14/17) will NOT apply to existing instances. Either (a) set the desired
  `blurRadius` in `window.glassControls` **before any instance is built**
  (e.g. in `index.html` boot or at the very top of `main.tsx`), or (b) accept
  that blur is fixed for an instance's lifetime and drop it from live presets.
- `tintOpacity` is **NOT** in `glassControls` — it is a per-instance
  constructor field (`this.tintOpacity`). It has its own uniform
  (`tintOpacityLoc`), so it *can* be changed live by pushing that uniform.

## Uniform locations on `gl_refs` (confirmed names)

`resolutionLoc, textureSizeLoc, scrollYLoc, pageHeightLoc, viewportHeightLoc,`
`blurRadiusLoc, borderRadiusLoc, containerPositionLoc, warpLoc,`
`edgeIntensityLoc, rimIntensityLoc, baseIntensityLoc,`
`edgeDistanceLoc, rimDistanceLoc, baseDistanceLoc,`
`cornerBoostLoc, rippleEffectLoc, tintOpacityLoc, imageLoc`
(plus attribute/buffer locs `positionLoc, texcoordLoc, positionBuffer, texcoordBuffer`).

### Canonical "live update" pattern (use this in tasks 09 & 14)

```js
function applyGlass(instance, controls) {
  const r = instance.gl_refs;
  if (!r || !r.gl) return; // fallback / not yet initialised
  const gl = r.gl;
  gl.useProgram(r.program ?? gl.getParameter(gl.CURRENT_PROGRAM));
  if (controls.edgeIntensity != null) gl.uniform1f(r.edgeIntensityLoc, controls.edgeIntensity);
  if (controls.rimIntensity  != null) gl.uniform1f(r.rimIntensityLoc,  controls.rimIntensity);
  if (controls.baseIntensity != null) gl.uniform1f(r.baseIntensityLoc, controls.baseIntensity);
  if (controls.tintOpacity   != null) gl.uniform1f(r.tintOpacityLoc,   controls.tintOpacity);
  // blurRadius is effectively baked at setup; pushing blurRadiusLoc live may
  // or may not visibly change output depending on how the shader samples it —
  // verify empirically before relying on it.
  instance.render?.();
}
```

> Note: `gl_refs` may not expose `program`. If `useProgram` is needed and not
> available, the library's own render loop already binds the program each
> frame, so simply pushing the uniform and waiting one frame (or calling
> `instance.render?.()`) is usually enough. Verify in task 04's smoke test.

## html2canvas / page sampling

- The library calls `html2canvas(document.body, { ... ignoreElements: el =>
  el.classList.contains("glass-container") /* ... */ })` in
  `capturePageSnapshot()`. So glass elements are excluded from the capture
  (no feedback loop) — good.
- **Implication:** anything you want *refracted* (masthead text, card copy)
  must NOT carry the `glass-container` class. The library's own `element`
  carries it; your sibling children layer must not.
- Sampling happens at construction and is not automatically re-run on layout
  change — that's why task 15 (resampling) exists.

## Positioning caveat (verify in task 04)

The library appends `instance.element` and positions it from
`getBoundingClientRect()`. Before assuming `position:absolute; inset:0` inside
your host works, inspect the element's computed style after construction and
adapt the `<GlassSurface>` host accordingly. Do not fight the library's
positioning blindly.
