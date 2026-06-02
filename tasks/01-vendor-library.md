# 01 · Vendor Liquid Glass JS into the project

**Phase:** Vendor · **Depends on:** — · **Blocks:** 02, 03

## Goal

Bring the Liquid Glass JS source files into this repo as vendored assets so
they ship with the Vite build and don't depend on a CDN at runtime. The
library is intentionally not on npm yet.

## Context

The library expects to be loaded via plain `<script>` tags. Its core files
are `container.js` (Container class) and `button.js` (Button class, extends
Container). It also needs `html2canvas` for page sampling. We will NOT add it
as an npm dependency — we vendor the same way the upstream demo does.

Upstream: https://github.com/dashersw/liquid-glass-js (MIT-licensed).

## Steps

1. Create `public/vendor/liquid-glass/` in the project root. Vite serves
   everything under `public/` verbatim at the site root, which matches the
   library's expectation of being loaded as a top-level script.
2. Fetch the latest `main` versions of these files from the upstream repo and
   commit them unmodified:
   - `container.js`
   - `button.js`
   - `glass.css`
3. Also vendor a pinned copy of `html2canvas@1.4.1` (UMD build) to
   `public/vendor/html2canvas/html2canvas.min.js`. Pin the version; do not
   chase `latest`.
4. Add a `public/vendor/liquid-glass/LICENSE` file with the upstream MIT
   notice + a one-line note: *"Vendored from dashersw/liquid-glass-js @
   <commit-sha>"*. Same for html2canvas (MIT).
5. Update `.gitignore` to make sure `public/vendor/` is NOT ignored.

## Deliverables

- `public/vendor/liquid-glass/{container.js,button.js,glass.css,LICENSE}`
- `public/vendor/html2canvas/{html2canvas.min.js,LICENSE}`

## Reconcile against verified facts

[00-library-facts.md](00-library-facts.md) was verified against
`dashersw/liquid-glass-js@main` at planning time, but `main` moves. After
vendoring, grep the pulled source to confirm the facts still hold:

- `grep -n "static instances" container.js` → present.
- `grep -n "this.element = document.createElement" container.js` → present.
- `grep -nE "window\.Container|window\.Button|export " container.js button.js`
  → **absent** (confirms the bare-class / window-promotion gotcha in task 02).
- `grep -n "tintOpacityLoc\|edgeIntensityLoc\|rimIntensityLoc\|baseIntensityLoc" container.js`
  → present.
- `grep -n "glassControls" container.js` → present (read at shader setup).

If any of these disagree with 00-library-facts.md, STOP and update both the
facts file and the dependent tasks (02, 04, 09, 14, 17) before proceeding.

## Acceptance checks

- `ls public/vendor/liquid-glass/` shows the three source files plus LICENSE.
- Files are byte-identical to the upstream versions at the pinned commit, and
  the LICENSE note records the exact commit SHA.
- `npm run build` still succeeds (no code changes consumed yet).

## Do NOT

- Do not add `liquid-glass-js` or `html2canvas` to `package.json`.
- Do not edit `container.js` or `button.js`. If something is missing, raise
  it in your handoff note — do not monkey-patch the vendor copy.
