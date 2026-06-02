# 08 · Convert ingredient chips to glass surfaces

**Phase:** Apply · **Depends on:** 04, 06

## Goal

Each ingredient chip (Mood / Goal / Setting) becomes a glass `rounded`
surface that lights up with the active vibe accent when selected.

## Files

- `src/components/OptionGroup.tsx`
- `src/styles/globals.css` (rule tweaks only)

## Implementation

1. Inside `OptionGroup`, replace the existing chip `<button>` markup with:
   ```tsx
   <GlassSurface
     type="rounded"
     borderRadius={20}
     tintOpacity={selected ? 0.45 : 0.18}
     className={`chip${selected ? " chip--selected" : ""}`}
   >
     <button
       type="button"
       role="radio"
       aria-checked={selected}
       onClick={() => onChange(opt.id)}
       className="chip__btn"
     >
       <span className="chip__emoji" aria-hidden="true">{opt.emoji}</span>
       <span className="chip__text">
         <span className="chip__label">{opt.label}</span>
         <span className="chip__blurb">{opt.blurb}</span>
       </span>
     </button>
   </GlassSurface>
   ```
2. Move all visual rules from `.chip` to the new `.chip` host wrapper, and
   add `.chip__btn` rules to make the inner button fill the surface and
   carry the click target.
3. The inner `<button>` is the real accessibility node — it MUST be
   keyboard-reachable. `GlassSurface` host is not focusable.
4. When `selected`, also set `--tick-accent`/`--vibe-accent` on the surface
   so the glass tint trends toward the active vibe colour (see task 14 for
   the global wiring; for this task, just pass the colour through inline
   style and pick it up in CSS).
5. Hover lift: keep the existing `transform: translateY(-2px)` on
   `.chip:hover`. The glass canvas inside will follow naturally.

## Acceptance checks

- Click a Mood chip → it pops into a higher tint, lifts slightly, and the
  glass refraction is visibly stronger.
- Tab through chips → focus ring lands on the inner `<button>`, never the
  glass surface, and `aria-checked` toggles correctly per radio semantics.
- Mobile (375×812): chips wrap into one column, glass effect still works,
  taps register.

## Do NOT

- Do not replace the chip `<button>` with the upstream `Button` class. The
  radio-group semantics matter and the upstream `Button` doesn't render as
  `role="radio"`.
