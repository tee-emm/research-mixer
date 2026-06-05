# 🍸 Research Mixer

**A vibe-coded job application for [Learners](https://joinlearners.com/) — by [Thomass Muir](https://www.thomassmuir.com/).**

Research Mixer is a playful-but-polished tool for the UX research community. You
walk up to the bar, combine four "ingredients," and it pours you a **conversation
card** plus a shareable **"Ask me about…" badge** — turning awkward networking,
Slack threads, mentorship chats and event breakouts into conversations worth
having.

It leans on three metaphors at once: a **cocktail mixer** (combine ingredients),
a **card deck** (draw a card), and an **event badge** (a shareable lanyard).

> Why a cocktail bar? It's not random — I interned at **LCBO|next**, Ontario's
> liquor board, running 15+ user interviews. I know my way around a drinks menu
> *and* a research plan. (There are easter eggs in the app that explain the
> rest — go find them. 🥚)

---

## What it does

Pick your mix:

1. **Research Mood** — Stakeholder Chaos · Synthesis Soup · Recruiting Goblin
   Mode · AI Anxiety · Insight Graveyard · Career Fog
2. **Community Goal** — advice · meet someone · critique · vent · learn · find a buddy
3. **Conversation Setting** — event breakout · coffee chat · Slack/Discord ·
   mentorship · team retro · portfolio review
4. **Vibe Dial** — Warm → Direct → Playful → Strategic → Spicy

Then **shake it up** to draw a card with a conversation starter, a follow-up,
a "find someone who…" prompt, a "best used for…" note, and a shareable badge.
Copy it, remix it, or save it for later.

**Order from the menu instead:** six **House Specials** — named cocktails mapped
to real research scenarios (*The Stakeholder Spritz*, *AI Negroni*, *Synthesis
Sour*…) — fill the whole mix in one tap.

## The clever bits

- **Every combination gets its own drink.** 1,080 mood × goal × setting × vibe
  combinations deterministically map to a pool of 18 real, photographed
  cocktails — change any ingredient and a different drink is poured.
- **Colour follows the mix.** Each drink floats on a backdrop colour blended
  from its mood + vibe, so every combination has its own look.
- **A live "proof" meter and a bartender's note** that change with your
  selection.
- **A liquid "pour" reveal** when a card is drawn, and a shaker that physically
  shakes.
- **Liquid-glass UI** (Apple-inspired WebGL refraction) over a warm,
  Learners-flavoured design system — bold Outfit type, lime accent, sticker
  details, and a procedural cocktail engine.

## Built for a research community

- **Storytelling first** — the whole point is turning a blank "so… what do you
  do?" moment into a story worth telling.
- **Accessible by default** — real radio groups, a native range dial, a skip
  link, visible focus rings, reduced-motion fallbacks, and keyboard-operable
  everything.
- **Responsive** — from a two-column bar on desktop to a clean single column on
  a phone.
- **Template-based now, AI-ready later** — card generation hides behind a
  `CardGenerator` interface; swapping the local generator for an AI endpoint is
  a one-line change.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
```

No keys, no backend — it runs entirely offline.

## Tech

- **React 18 + TypeScript + Vite**
- **Liquid Glass** (`dashersw/liquid-glass-js`, vendored) for the WebGL glass
- Procedural cocktail engine + a 1,080-combination deterministic drink mapping
- Real cocktail photography from [TheCocktailDB](https://www.thecocktaildb.com/),
  background-removed locally with `rembg` (U²-Net)
- Zero runtime dependencies beyond React

## Project structure

```
src/
  components/        Header, JobAppBanner, SignatureMixes, ShakerPanel,
                     DrinkPhoto, ResultCard, Badge, SavedCards, HireMe, …
    glass/           GlassSurface + GlassButton React wrappers
  data/              Reusable ingredient + drink + specials data objects
  lib/               types, generator (CardGenerator), storage, color, share
  hooks/             useResearchMixer, useEasterEggs, useGlass*
  styles/globals.css Design system + animations
public/assets/drinks Background-removed cocktail cutouts
```

## 🥚 Easter eggs

There are a few ways to find out *why you should hire me*. Try the Konami code,
or triple-click the logo, or just open the dev console. The rest is up to you.

## About

**Thomass Muir** — Toronto-based designer & storyteller, University of Waterloo
(Global Business & Digital Arts), with UX research experience at LCBO|next and
the City of Toronto. Available for new opportunities.

- 🌐 Portfolio — <https://www.thomassmuir.com/>
- 🍸 The community this is for — <https://joinlearners.com/>

---

<sub>Cocktail imagery © their respective photographers via TheCocktailDB, used
for this non-commercial portfolio piece. Not affiliated with Learners — just
very interested.</sub>
