# 🍸 Research Mixer

A playful-but-polished community tool for UX researchers. Combine four
ingredients — a **Mood**, a **Goal**, a **Setting** and a **Vibe** — and draw a
conversation card plus a shareable **“Ask me about…”** event badge. It turns
awkward networking, Slack threads, mentorship chats and event breakouts into
more useful conversations.

It leans on three metaphors at once: a **cocktail mixer** (combine ingredients),
a **card deck** (draw a card), and an **event badge** (a shareable lanyard).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

## Core flow

1. **Research Mood** — the emotional base (Stakeholder Chaos, Synthesis Soup, …)
2. **Community Goal** — what you want (advice, meet someone, critique, …)
3. **Conversation Setting** — where it happens (breakout, coffee chat, Slack, …)
4. **Vibe Dial** — the tone (Warm → Direct → Playful → Strategic → Spicy)
5. **Mix** → a card title, conversation starter, follow-up, “find someone who…”,
   “best used for…” and a shareable badge. Copy, share, or save it.

## Project structure

```
public/vendor/
  liquid-glass/   container.js, button.js, glass.css, LICENSE
  html2canvas/    html2canvas.min.js, LICENSE
public/assets/
  research-mixer-glass-backdrop.png  Visual content layer for refraction
src/
  data/            Reusable ingredient data objects + copy templates
    moods.ts goals.ts settings.ts vibes.ts templates.ts
  lib/
    types.ts       Domain types + the CardGenerator contract
    generator.ts   LocalCardGenerator (template-based) — the swap point for AI
    storage.ts     CardStore seam for saved cards (localStorage today)
    share.ts       Clipboard + Web Share helpers
    random.ts      Seeded PRNG for reproducible "re-mix" variants
    glassPresets.ts  Vibe-aware WebGL glass tuning
  hooks/
    useResearchMixer.ts   Central app state
    useGlassReady.ts      Script/WebGL/reduced-motion readiness gate
    useGlassResample.ts   Throttled glass resize/render refreshes
  components/
    Header, MixerControls, OptionGroup, VibeDial,
    ResultCard, Badge, SavedCards, BuildNotes
    glass/GlassSurface.tsx, glass/GlassButton.tsx
  styles/globals.css       Design system + animations
  types/liquid-glass.d.ts  Ambient types for the vendored scripts
```

## Designed-in seams

- **Local & template-based v1.** Cards are generated entirely offline from the
  data objects in `src/data` — fast, predictable, no network.
- **API-ready.** Generation hides behind the `CardGenerator` interface in
  `lib/types.ts`. To add AI, implement an `ApiCardGenerator` and swap the single
  `cardGenerator` export in `lib/generator.ts`; the UI is untouched (the
  interface already allows a `Promise` return).
- **Save-ready.** Saved cards persist on-device through the `CardStore`
  interface in `lib/storage.ts`, ready to grow into synced, account-backed
  collections.
- **Accessible.** Real radio groups, a native range dial, visible focus rings,
  and `prefers-reduced-motion` support.

## Glass layer

The liquid glass treatment pairs the app's warm analog mixer metaphor with a
cool refractive surface language. The goal is tactile and polished without
turning the UX research workflow into a toy.

The WebGL effect is provided by `dashersw/liquid-glass-js`, vendored in
`public/vendor/` alongside `html2canvas`. React talks to those scripts through
`GlassSurface` and `GlassButton`, typed by `src/types/liquid-glass.d.ts`; vibe
changes are tuned in one place, `src/lib/glassPresets.ts`.

The backdrop in `public/assets/research-mixer-glass-backdrop.png` is part of
the glass system, not decoration. Liquid Glass needs visual content beneath it:
the generated image supplies color, caustics, ribbons, translucent cards, and
quiet ivory space for the lenses to bend while keeping the app controls readable.

The UI intentionally separates content material from controls. Large readable
surfaces use CSS translucent material with backdrop blur; WebGL Liquid Glass is
reserved for selected chips and command buttons where refraction can stay crisp
instead of becoming cloudy rectangular panels. The vendored shader alpha is
tuned so the center stays clear while rim/edge definition carries the material.

The glass layer is removable by design. Replace `GlassSurface` with a regular
CSS surface element, swap `GlassButton` for native buttons, and delete
`public/vendor/`. The data layer, generator, saved-card store, and share logic
do not depend on the glass implementation.

WebGL is required for the full refractive experience. Browsers without WebGL,
users with reduced motion enabled, or surfaces above the instance cap get an
automatic CSS frosted fallback.
