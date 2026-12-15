---
name: KBR Real Estate Group
description: An architectural monograph — institutional restraint rendered in near-black, bronze, and alabaster, with zero rounded corners anywhere.
colors:
  obsidian: "#0A0A0C"
  obsidian-light: "#1C1C1E"
  ink: "#3A3835"
  ink-light: "#53504B"
  bronze: "#C5A880"
  bronze-light: "#D9C4A4"
  bronze-dark: "#A98A5E"
  bronze-ink: "#7E6239"
  alabaster: "#F6F5F2"
  alabaster-dim: "#EDEBE5"
  stone-muted: "#6B6963"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  micro-label:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.1em"
rounded:
  none: "0px"
components:
  button-primary:
    backgroundColor: "{colors.obsidian}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.obsidian}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bronze}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 32px"
  button-gold:
    backgroundColor: "{colors.bronze}"
    textColor: "{colors.obsidian}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "14px 32px"
  card-premium:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  chip:
    backgroundColor: "rgba(10, 10, 12, 0.03)"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 10px"
---

# Design System: KBR Real Estate Group

## Overview
**Creative North Star: "The Architectural Monograph"**

The system reads like the printed monograph of an architecture firm's own portfolio: obsidian ink on alabaster stock, a single bronze accent reserved for signal (status, emphasis, hover), and every edge left square, as if cut on a drafting table rather than rounded in software. Numbered overlines ("01 / Retail", "02 / Residential") catalogue each holding the way a monograph indexes its plates. Playfair Display is rationed to genuinely editorial moments — the hero headline, an occasional pull-quote — while Plus Jakarta Sans carries every default heading, label, and paragraph, keeping the day-to-day interface disciplined rather than ornamental.

Confirmed visual rejections: no rounded corners anywhere in the system, no drop-shadow elevation (depth comes from hairline borders and soft gradient washes instead), no raw `#C5A880` bronze set as text on light surfaces (fails WCAG AA; the deeper `#7E6239` ink variant is required there), and no stock or AI-generated photography standing in for a real property.

**Key Characteristics:**
- Sharp, unrounded, rectilinear forms throughout (cards, chips, buttons, badges, inputs).
- A single bronze accent against near-black and alabaster; no competing secondary hue.
- Serif display type rationed to a few editorial moments; sans-serif carries the rest of the hierarchy.
- Flat, hairline-bordered surfaces instead of shadow-based elevation.
- Restrained, interruptible motion: 300ms transitions, a 0.98 press-scale, full respect for reduced motion.

## Colors
A near-monochrome obsidian-and-alabaster field with one disciplined bronze accent; no secondary hue competes with it.

### Primary
- **Obsidian** (`#0A0A0C`): near-black. Default heading color, primary button fill, dark section backgrounds, body-ink tint source.
- **Obsidian Light** (`#1C1C1E`): lighter dark-surface fill, e.g. `section-dark`'s lifted panels.

### Secondary
- **Bronze** (`#C5A880`): the system's one accent. Button fills on dark surfaces, hover states, dividers, focus rings. Never used as text on alabaster — fails AA at 2.1:1.
- **Bronze Dark** (`#A98A5E`): deeper bronze variant for borders and emphasis.
- **Bronze Light** (`#D9C4A4`): lightest bronze, used sparingly for tints.
- **Bronze Ink** (`#7E6239`): the AA-safe bronze for text and overlines on light/alabaster backgrounds (5.2:1 contrast). This, not raw Bronze, is the "gold text" color.

### Neutral
- **Alabaster** (`#F6F5F2`): the site's paper-white. Default page background.
- **Alabaster Dim** (`#EDEBE5`): a half-step warmer/deeper neutral for layered interior-page gradients.
- **Ink** (`#3A3835`): a warm near-black distinct from Obsidian; carries body text links, nav text, and hairline borders at reduced opacity (e.g. 10% for card borders).
- **Ink Light** (`#53504B`): lighter ink variant.
- **Stone Muted** (`#6B6963`): muted secondary text and de-emphasized labels.

### Named Rules
**The Single Accent Rule.** Bronze is the only accent color in the system; nothing else competes for attention, so every bronze touch should be a genuine signal (hover, status, active state, CTA), not decoration.

**The AA Ink Rule.** Bronze text on any light/alabaster surface must use `#7E6239` (Bronze Ink), never the raw `#C5A880` swatch, which fails WCAG AA.

## Typography
**Display font:** Playfair Display, serif — reserved for the hero headline and occasional editorial pull-quotes; it is a special occasion, not the default heading font.
**Body/Label font:** Plus Jakarta Sans, sans-serif (weights 300–700) — the workhorse for every default heading (`h1`–`h6`), paragraph, label, and button.

### Hierarchy
- **Display** (Playfair Display, 700, 3.75rem desktop / 1.875rem mobile, line-height 1.05, tracking -0.025em): the single hero `<h1>` on Home; set in serif specifically to break from the sans default and mark the one moment of editorial voice.
- **Title** (Plus Jakarta Sans, 600, 2.25rem desktop / 1.5rem mobile, tracking -0.025em): the default `h2`/`h3` treatment used everywhere else, including property names in cards (though property-card titles specifically opt back into serif at a smaller size — see Components).
- **Body** (Plus Jakarta Sans, 400, 1rem, line-height 1.625, ink at 80% opacity): default paragraph text.
- **Label** (Plus Jakarta Sans, 600, 0.75rem, uppercase, tracking 0.08em "luxury" tracking): page-level section overlines (`.heading-overline`) and all button text. This uppercase micro-label treatment, paired with the luxury tracking, is the system's most recognizable typographic signature.
- **Micro-Label** (Plus Jakarta Sans, 600, 0.6875rem/11px, uppercase, tracking ~0.1em): a tighter sibling of Label used one level down — property-card and panel overlines ("01 / Retail"), metadata-chip labels (sq ft/beds/baths), and status pills. Same voice as Label, scaled down for denser contexts.

## Layout
Mobile-first with hard viewport guards (`w-full max-w-full overflow-x-hidden` on `html` and `body`) to prevent horizontal scroll regressions. Headline sizes scale across four breakpoints (`sm`, `md`, `lg` on top of a mobile base) rather than fluid clamp(). Interior pages sit on a gently layered background (`interior-page-shell`): alabaster at the top softening through three warmer, slightly darker stops toward the bottom, with two faint radial washes (obsidian at 5% near the bottom edge, bronze at 10% toward the bottom-right) — just enough depth to avoid a flat, printer-paper field without introducing visible gradients. Home, Properties, and Developments keep a horizontal snap-scroll rail on mobile (`snap-carousel`: hidden scrollbar, native momentum) as a deliberate, native-feeling alternative to a vertical stack.

## Elevation & Depth
Explicitly flat. There is no real elevation shadow system: `shadow-premium` (`0 1px 0 rgba(10,10,12,0.04)`) and `shadow-premium-lg` (`0 1px 0 rgba(10,10,12,0.06)`) are both single-pixel hairlines, not lift. Depth is conveyed instead by 1px borders at low opacity (`border-brand-dark/10`) and by the soft gradient washes in `interior-page-shell`, never by `box-shadow` blur. Focus state borrows the accent instead of a shadow: a 2px bronze ring at 70% opacity with a 2px offset (`ring-2 ring-brand-gold/70 ring-offset-2`).

**Named Rule — The No-Lift Rule.** Nothing in the system "lifts" off the page with a soft shadow; surfaces differentiate with a hairline border or a one-pixel offset only.

## Shapes
Zero border-radius everywhere: cards, buttons, chips, status badges, and inputs are all `rounded-none`. Corners stay perfectly square at every size. The only curvature permitted in the system is the organic gradient washes in `interior-page-shell`'s background and the circular motion of the mobile menu's own chrome (not a content shape). Borders are hairline (1px) and low-opacity, functioning as the primary separation device in place of radius or shadow.

**Named Rule — The Squared Rule.** No element in this system ever has a rounded corner; sharpness is a deliberate signature evoking drafted, architectural precision, not an oversight to "fix."

## Motion
Quiet and quick; nothing bounces. Two curves, defined in `tailwind.config.js`: `ease-out-strong` (`cubic-bezier(0.23, 1, 0.32, 1)`) for anything entering, pressing, or zooming, and `ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) for the Quick View drawer. Color changes use the default ease.
- Hover color: 200ms. Button press: 160ms. Dropdowns and disclosure: 200ms. Photo zoom (1.03 at most): 300ms.
- Drawer: 300ms in, 200ms out. Exits are always quicker than entrances.
- Hero: 600ms crossfade with a slow linear drift; the only ambient motion on the site, always pausable.
- Only clickable things respond to hover, and hover styles apply only to real pointers, never to touch.
- Animate `transform` and `opacity`, never `width` or `all`. Loading states are static.

## Components
**Buttons.** Character: flat, square-cornered, uppercase-labeled CTAs with a single accent swap on hover, never a shape change.
- `btn-primary`: obsidian fill, white text. Hover inverts to bronze fill with obsidian text. Active presses to 98% scale.
- `btn-outline`: bronze 1px border, bronze text, transparent fill. Hover fills bronze with obsidian text.
- `btn-outline-dark`: translucent obsidian border (30%), obsidian text — the secondary CTA on light surfaces. Hover fills solid obsidian with white text.
- `btn-gold`: bronze fill, obsidian text — the primary conversion CTA on dark surfaces. Hover lightens to white.
- `btn-ghost-light`: white border at 40% opacity, white text — for CTAs layered directly over hero photography. Hover fills white with obsidian text.
- All variants share: `rounded-none`, `px-8 py-3.5` padding, `text-sm font-semibold uppercase` label typography at luxury tracking, 200ms color transitions, and an `active:scale-[0.98]` press over 160ms.

**Cards.** Character: a quiet white plane that only reveals itself through its border.
- `card-premium`: white fill, 1px obsidian-at-10% border, no shadow. On hover the border brightens to bronze at 40% opacity — the only feedback, no lift or scale.

**Property Card** (signature component). The system's most load-bearing component: an `article.card-premium` shell holding (top) a 4:3 image area with a static obsidian ground behind the photo while it loads, a bottom-anchored dark scrim gradient for legible overlay text, and a status pill (white at 90%, blurred, top-left) when a status exists; (body) a numbered, bronze-ink overline ("01 / Retail"), a serif title at a smaller display size (breaking from the default sans Title role deliberately, as the one place property identity gets editorial weight), optional metadata chips, a muted location line, and a primary "Request Details" button pinned to the bottom of the card via flex `mt-auto` regardless of content length above it.

**Metadata Chip.** Character: a small factual tag, never decorative. Hairline-bordered, `rounded-none`, tiny uppercase label in muted ink followed by a tabular-nums value (sq ft, beds, baths).

**Section Bands.** `section-dark` (obsidian background, white text) and `section-navy` (the deeper "Ink" background, white text) mark high-attention bands; paragraphs inside drop to 75–80% white opacity and links pick up bronze on hover, keeping the bands legible without competing with body copy elsewhere.

**Divider.** `divider-gold`: a 1px-tall, 4rem-wide bronze rule used as an editorial section marker, echoing a monograph's chapter break.

## Do's and Don'ts

### Do:
- **Do** keep every corner square (`rounded-none`) — this is the system's core identity marker, not a default left unstyled.
- **Do** reserve Playfair Display for genuinely editorial moments (the hero `<h1>`, property-card titles, occasional pull-quotes); leave every default heading in Plus Jakarta Sans.
- **Do** use `#7E6239` (Bronze Ink), never raw `#C5A880`, for bronze text on alabaster or white.
- **Do** convey depth with 1px hairline borders and the existing gradient washes, never with a blurred `box-shadow`.
- **Do** follow the Motion timings, keep the `active:scale-[0.98]` press, and keep `prefers-reduced-motion` fully respected, including in scripted scrolling.
- **Do** keep the mobile snap-scroll rail on Home, Properties, and Developments as a distinct, intentional mobile pattern.
- **Do** use real photography of actual KBR properties; where none exists yet, use a clearly labeled placeholder slot.

### Don't:
- **Don't** add a rounded corner anywhere, even "just this once" for a new component.
- **Don't** introduce a drop-shadow elevation system; the system is deliberately flat.
- **Don't** make every heading serif — Playfair Display is a special occasion, and overusing it flattens the one editorial signal the system has.
- **Don't** substitute stock or AI-generated imagery for a real property photo.
- **Don't** change existing wording, headlines, or claims as part of visual refinement work.
