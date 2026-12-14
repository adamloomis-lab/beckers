# Becker's Restaurant: design system

## Brief

- Subject: Becker's Restaurant, 1601 West Prospect Road, Ashtabula, Ohio. Open since 1985.
- Audience: locals and families, an older-leaning crowd, people deciding where to eat today.
- Job: show the food, the hours and how to get there; take catering, room and job enquiries.
- Stack: the existing Vite + React + Tailwind 4 + wouter build with static prerender. No new
  runtime libraries; motion is CSS and IntersectionObserver.

## Concept card

```
Idea:        The site is the glass bakery case by the door: everything Becker's
             offers sits on a shelf behind a black hand-lettered tent card.
Metaphor:    A diner bakery case. Trays, shelves, stainless rails, tent cards, glass.
Signature:   The hero case: six real plates on two shelves, each with its tent
             card, behind glass with a slow drifting reflection.
Emotion:     Walking in the door hungry and seeing the case.
Motion verb: Slide like a tray. Level, short, from the side. Cards tip when touched.
Screenshot:  The muffin shelf: the real case photo beside a wall of flavour cards.
```

Anchor: the real case at Becker's and its black tent cards ("Boston Cream", "Morning Glory"),
photographed in `public/images/bakery-case.jpg`. Swap in another restaurant and the idea fails.

Runners-up: "the clock" (the site opens on the meal being served now) lives on as the live
open/closed line in the hero. "Mammoth" (everything served too big) lives on in the type scale.

## Palette (all from the case photo and the printed menu)

| Role | Value | Source |
|---|---|---|
| ground | `#f5f3ef` | the white trays |
| ink / dark field | `#17141a` | tent-card black |
| muted | `#46404b`, `#625c67` | AA on ground |
| line / stainless | `#dcd8d0`, `#cfcac1` | shelf rails |
| accent | `#45269c` | the purple from the logo (logo colours are purple, white, black) |
| second field | `#45269c` | The Breakroom purple on the menu cover; bar and events only |

Token names from the earlier build (`brick`, `steel`, `gold`, `cream`) are kept and remapped
so every page inherits the system.

## Type

- Display: Bricolage Grotesque 800, tracking -0.03 to -0.045em, leading 0.92 to 1.02.
- Text and UI: Hanken Grotesk, 18px body for an older crowd.
- Tent cards only: Knewave, the brush lettering on the real cards. Never for body or headings.

## Shape, grid, rhythm

- Radius: 3 to 4px on cards and buttons, 6px on photos and panels. Nothing pill-shaped.
- 12 columns, content hangs from columns 1 and 7.
- Section rhythm varies: split case hero, black rail, asymmetric muffin shelf, full-width index
  rows, photo wall, purple field, one large quote, black visit finale.

## Motion language

- One ease: `cubic-bezier(0.2, 0.8, 0.2, 1)`. Reveals slide 30px from the side over 0.7s.
- Buttons: the fill slides up from below. Nav links: an underline slides in from the left.
- Index rows: a black tray slides across and the photo slides in.
- Tent cards tip 3 degrees when their link is pointed at; the photo nudges forward.
- Idle: the glass reflection drifts across the case (17s, alternate). Off under reduced motion.
- No loader, no WebGL, no smooth-scroll library: a restaurant site should open instantly.

## Decisions written down

- Food photos are 960px phone shots, so they are shown small and sharp on shelves instead of
  stretched full-bleed under a tint.
- The nav is always a solid light bar; no transparent-over-photo state.
- The desktop floating Directions / Call cluster and the chat teaser popup are removed. Phone
  is in the nav on every page; chat and listen remain as single buttons.
- The Breakroom is not named in copy until the owner confirms what it is. Only its purple is used.

## Hero flow (added 2026-12-14)

Every page hero (home, inner pages, 404) sits on a moving purple field, `HeroFlow` plus `.hero-flow` in `src/index.css`: three slow currents of lighter and deeper purple, three ribbon lines drifting sideways, and a poured-glaze wave edge that flows into the next section. Transforms only, off under reduced motion. Inside it the accent token turns to ink and the highlight to pale lavender so buttons and focus stay visible.
