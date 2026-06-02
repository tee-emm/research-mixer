# Liquid Glass Integration — Task Plan

Goal: re-skin the existing **Research Mixer** React app with the
[Liquid Glass JS](https://github.com/dashersw/liquid-glass-js) library so that
the cards, buttons, badge, and chips render as Apple-style refractive glass on
top of the existing warm background — without breaking responsiveness,
accessibility, or the template-based data layer.

The library is vanilla-JS, WebGL-driven, and assumes script-tag loading +
`html2canvas` page sampling. The current app is React 18 + TypeScript + Vite.
So the work splits cleanly into three phases:

1. **Vendor the library** into the Vite project and get a single glass element
   rendering inside React.
2. **Wrap it in idiomatic React** — `<GlassSurface>` and `<GlassButton>`
   components with refs, cleanup, and resize handling.
3. **Apply** the new components across the existing UI in the right places,
   tune the glass parameters, and verify accessibility + responsiveness.

Tasks are numbered so agents can pick them up in order. Each task file states
its goal, inputs, deliverables, and acceptance checks. Do not skip the
"verify" step at the bottom of each task.

## Order

> **Before anything else, read [00-library-facts.md](00-library-facts.md).**
> It records the library's real API as verified against source — the upstream
> README is wrong in several places that will break a naïve integration
> (notably: the library never sets `window.Container`, and `tintOpacity` /
> `blurRadius` are not live-updatable through `window.glassControls`).

| #   | Task                                                                                          | Phase   |
| --- | --------------------------------------------------------------------------------------------- | ------- |
| 00  | [Library facts — READ FIRST](00-library-facts.md)                                             | —       |
| 01  | [Vendor Liquid Glass JS](01-vendor-library.md)                                                | Vendor  |
| 02  | [Load the library + html2canvas in index.html](02-script-loading.md)                          | Vendor  |
| 03  | [Add TypeScript ambient types for the global library](03-ambient-types.md)                    | Vendor  |
| 04  | [Build a `<GlassSurface>` React wrapper around `Container`](04-glass-surface-component.md)    | Wrap    |
| 05  | [Build a `<GlassButton>` React wrapper around `Button`](05-glass-button-component.md)         | Wrap    |
| 06  | [Add a `useGlassReady` hook that gates render until library + page are ready](06-ready-hook.md)| Wrap   |
| 07  | [Apply glass to the masthead background tablet](07-skin-masthead.md)                          | Apply   |
| 08  | [Convert ingredient chips to glass surfaces](08-skin-chips.md)                                | Apply   |
| 09  | [Convert the Vibe Dial container to a glass shell](09-skin-vibe-dial.md)                      | Apply   |
| 10  | [Convert the Mix CTA to a `<GlassButton type="pill">`](10-skin-mix-button.md)                 | Apply   |
| 11  | [Convert the result card + lanyard badge to glass surfaces](11-skin-result-card.md)           | Apply   |
| 12  | [Convert Copy / Share / Save action buttons](12-skin-action-buttons.md)                       | Apply   |
| 13  | [Convert saved-cards shelf items to glass surfaces](13-skin-saved-cards.md)                   | Apply   |
| 14  | [Tune global glass parameters per vibe accent](14-vibe-aware-glass.md)                        | Polish  |
| 15  | [Refresh page-sampling on layout shifts / scroll / vibe change](15-resampling.md)             | Polish  |
| 16  | [Accessibility + reduced-motion fallbacks](16-a11y-fallbacks.md)                              | Polish  |
| 17  | [Performance: throttle, instance cap, lazy init for off-screen surfaces](17-performance.md)   | Polish  |
| 18  | [Cross-browser + mobile verification with the preview tool](18-verify.md)                     | Verify  |
| 19  | [Update README + Build Notes section to document the glass layer](19-docs.md)                 | Verify  |

## Guardrails for every task

- **Ground truth lives in [00-library-facts.md](00-library-facts.md).** When
  the README's API claims and the source disagree, the source wins. Do not
  trust the upstream README's "Custom Glass Controls" snippet wholesale.
- **Anything you want refracted must not carry the `glass-container` class** —
  html2canvas ignores those during page sampling, so a glass-classed element
  won't appear in the refraction.
- **Do not regress the existing data layer.** Files in `src/data/` and
  `src/lib/{types,generator,storage,share,random}.ts` are off-limits unless a
  task explicitly says so.
- **No new npm dependencies** unless a task explicitly approves one. The
  library is intentionally script-tag loaded.
- **Keep React rendering pure.** All `Container`/`Button` instances must be
  created inside `useEffect`, stored in refs, and torn down on unmount.
- **Preserve accessibility.** The DOM element under each glass surface must
  remain a real `<button>`/`role="radio"` with focus styles. Glass is purely
  decorative; the existing semantics ship the meaning.
- **Verify visually** with the `Claude_Preview` MCP tool after each apply task.
  Take a screenshot at desktop (1280×900) and mobile (375×812).
- **Stop on red.** If `npx tsc -b` or `npx vite build` fails, fix before
  moving on. Do not silence type errors with `any`; use the ambient types
  from task 03.

## Definition of done (whole plan)

- All 19 tasks complete and checked.
- `npm run build` succeeds with zero TS errors.
- Desktop and mobile screenshots show glass effects on cards, chips, the Mix
  CTA, the badge, and the saved-cards shelf.
- Reduced-motion users and WebGL-less browsers see the original warm
  surface (no broken layout).
- README's "How this works" section mentions the glass layer and where to
  tune it.
