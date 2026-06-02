# 18 · Cross-browser + mobile verification

**Phase:** Verify · **Depends on:** every preceding Apply + Polish task

## Goal

Confirm the glass layer works end-to-end across breakpoints and the
fallback paths. Capture evidence for the handoff.

## Steps

1. **Build.** Run `npm run build`. Must succeed with zero TS errors and no
   warnings besides the expected Vite bundle-size note.
2. **Dev server.** Start via the `Claude_Preview` MCP tool
   (`mcp__Claude_Preview__preview_start` with the `research-mixer` config).
3. **Desktop pass** (1280×900):
   - Screenshot the empty state (before mixing).
   - Click Mix; screenshot the result card with badge.
   - Save the card; screenshot the saved shelf.
   - Open Build Notes; screenshot.
   - Toggle vibe to Spicy; screenshot to compare tint shift.
4. **Mobile pass** (375×812): repeat all five screenshots.
5. **Tablet pass** (768×1024): one screenshot of the main mixer view.
6. **Reduced motion**: set `prefers-reduced-motion: reduce` via DevTools
   (or the preview tool's `colorScheme` lever doesn't cover it — fall back
   to evaluating CSS in the page). Screenshot the fallback look.
7. **No-WebGL**: block `container.js` in DevTools Network panel, hard
   reload, screenshot.
8. **Console**: confirm zero errors, zero warnings on a clean load.

## Deliverable

A new `tasks/18-verify.report.md` checked into the repo with all the
screenshots embedded (or linked) plus a one-line note per check: pass /
fail / observation.

## Failure protocol

If any check fails: stop, open a new task numbered `18a`, `18b`, … that
isolates the regression. Do not proceed to task 19 until everything passes.
