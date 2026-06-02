# 07 · Skin the masthead with a glass background tablet

**Phase:** Apply · **Depends on:** 04, 06

## Goal

Place the `Research Mixer` wordmark and tagline on a soft glass "tablet" so
the masthead reads as the first instance of the design language.

## Steps

1. Edit `src/components/Header.tsx`.
2. Wrap the inner content of `.masthead` in a `<GlassSurface type="rounded"
   borderRadius={32} tintOpacity={0.22}>`. Move the existing `.masthead__brand`
   and `.masthead__tagline` into the surface's children.
3. Add a new class `.masthead__tablet` to the host glass div for sizing:
   `max-width: 720px; margin: 0 auto; padding: 28px 36px;`. Update
   `globals.css` accordingly.
4. The radial accents on `<body>` should still bleed through — confirm by
   visual check that the glass refracts the warm gradient.

## Acceptance checks

- Desktop screenshot (1280×900): the header sits inside a softly refractive
  rounded tablet. Wordmark and tagline are readable, no contrast issues.
- Mobile screenshot (375×812): the tablet shrinks gracefully, padding feels
  right.
- Tab to the page — the first focusable element is still the first chip in
  the Mood group (not the glass surface, which has no `tabindex`).

## Visual reference

> "Like an Apple Liquid Glass page header on iPadOS 26 — soft, present,
> never loud."

## Do NOT

- Do not change the wordmark text or the tagline copy.
- Do not push the float-animation emoji into the glass overlay — it stays in
  the children layer.
