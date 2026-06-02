# 02 · Load Liquid Glass + html2canvas from index.html

**Phase:** Vendor · **Depends on:** 01 · **Blocks:** 04, 05

## Goal

Get the vendored scripts onto the page in the right order so `Container` and
`Button` are available as globals before the React app boots.

## Steps

1. Edit `index.html`. Inside `<head>`, after the Google Fonts links, add a
   `<link rel="stylesheet" href="/vendor/liquid-glass/glass.css" />`.
2. Inside `<body>`, BEFORE `<script type="module" src="/src/main.tsx">`, load
   the scripts in this exact order:
   ```html
   <script src="/vendor/html2canvas/html2canvas.min.js"></script>
   <script src="/vendor/liquid-glass/container.js"></script>
   <script src="/vendor/liquid-glass/button.js"></script>
   ```
   Order matters: `button.js` reads `Container` from the global scope.
3. Add a tiny inline boot script *immediately after* the three vendor
   scripts. **This is load-bearing**: `container.js`/`button.js` declare bare
   `class Container` / `class Button` and do NOT assign them to `window` (see
   [00-library-facts.md](00-library-facts.md)). A bare top-level `class` is a
   lexical global, not a `window` property, and the ESM React app cannot
   reliably reach it. The boot script must **promote** them onto `window`,
   then set the ready flag task 06 watches:
   ```html
   <script>
     // Promote the bare classes onto window so the ESM app can reach them.
     window.Container = Container;
     window.Button = Button;
     window.__liquidGlassReady =
       typeof window.Container === "function" &&
       typeof window.Button === "function" &&
       typeof window.html2canvas === "function";
   </script>
   ```
   If `window.Container = Container` throws a `ReferenceError`, the script
   order is wrong — `container.js` must execute before this block.
4. Add a `<noscript>` block inside `<body>` that explains the app needs JS.

## Acceptance checks

- `npm run dev` starts cleanly. Open DevTools console:
  - `typeof window.Container === "function"` → `true`
  - `typeof window.Button === "function"` → `true`
  - `typeof window.html2canvas === "function"` → `true`
  - `window.__liquidGlassReady === true`
- No 404s in the Network panel for `/vendor/...` files.
- The existing UI still renders unchanged — we haven't applied glass yet.

## Notes

- Vite serves `public/` at the root in dev AND production builds. Do not use
  relative paths like `./vendor/...`; always start with `/vendor/...`.
- Do NOT import these via `import` statements in `src/`. They are global
  side-effect scripts.
