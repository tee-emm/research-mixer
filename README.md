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
src/
  data/            Reusable ingredient data objects + copy templates
    moods.ts goals.ts settings.ts vibes.ts templates.ts
  lib/
    types.ts       Domain types + the CardGenerator contract
    generator.ts   LocalCardGenerator (template-based) — the swap point for AI
    storage.ts     CardStore seam for saved cards (localStorage today)
    share.ts       Clipboard + Web Share helpers
    random.ts      Seeded PRNG for reproducible "re-mix" variants
  hooks/
    useResearchMixer.ts   Central app state
  components/
    Header, MixerControls, OptionGroup, VibeDial,
    ResultCard, Badge, SavedCards, BuildNotes
  styles/globals.css       Design system + animations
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
