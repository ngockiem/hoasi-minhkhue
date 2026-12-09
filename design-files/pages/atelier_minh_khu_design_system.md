---
name: "Atelier Minh Khuê — European Gallery"
description: "Quiet, editorial European gallery design system pairing warm ivory surfaces, deep charcoal typography, and muted bronze hairlines."
---

## Overview

Atelier Minh Khuê is a personal fine-art gallery and acquisition space inspired by private salons in Paris and Milan. The interface steps back completely so original paintings and limited editions hold undivided attention. Generous negative space, unhurried serif proportions, and restrained bronze hairlines create a calm, museum-grade atmosphere across both Vietnamese and English.

## Colors

The palette is strictly restrained: warm ivory ground (`#FDFBF7`), deep charcoal ink (`#1C1C1C`), muted stone-gray secondary text (`#5E5E5C`), and a single muted bronze accent (`#B8A28C`) reserved exclusively for hairline rules, artwork framing borders, and subtle interactive states. No saturated hues, gradients, or dark-mode themes are used.

- **Surface & Ground:** Warm ivory `#FDFBF7` evokes archival cotton rag paper and sunlit gallery walls.
- **Primary & Ink:** Deep charcoal `#1C1C1C` anchors headings, body copy, and primary acquisition CTAs, shifting to `#313030` on hover.
- **Accent:** Muted bronze `#B8A28C` provides quiet architectural structure through 1px rules and thin artwork borders.

```yaml
colors:
  surface: "#FDFBF7"
  surface-container-low: "#F2F0ED"
  surface-container: "#E4E2DE"
  on-surface: "#1C1C1C"
  on-surface-variant: "#5E5E5C"
  primary: "#1C1C1C"
  primary-hover: "#313030"
  on-primary: "#FDFBF7"
  accent: "#B8A28C"
  on-accent: "#26190A"
  outline: "#B8A28C"
  outline-variant: "#E4E2DE"
```

## Typography

Editorial hierarchy pairs **Cormorant Garamond** for exhibition titles, artwork names, and gallery headers with **Plus Jakarta Sans** for medium descriptions, dimensions, navigation, and bilingual prose. Both families support Vietnamese diacritics cleanly, with Plus Jakarta Sans lending softer humanist warmth to body and label text. Line heights are generous, and display titles above 32px include `-mobile` counterparts for responsive scaling.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 300
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (max 1280px) governs desktop viewports with generous side margins (`48px` on desktop, `20px` on mobile), while hero imagery extends nearly full-bleed. Sections are separated by expansive vertical whitespace (`96px`–`128px`) rather than cards, boxes, or divider lines. Artwork grids use asymmetric 2- and 3-column tracks with wide gutters (`40px`) on desktop, collapsing cleanly to 1 column on mobile.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 40px
  section: 96px
  section-lg: 128px
  page-margin: 48px
```

## Elevation & Depth

The gallery is strictly flat. Depth is communicated through scale, negative space, and 1px muted bronze hairlines (`#B8A28C`). Heavy drop shadows, blurred glass panels, and elevated cards are forbidden; artwork surfaces remain crisp and unembellished.

## Shapes

Sharp architectural edges (`0px`) frame paintings, buttons, and hairline dividers, reinforcing a timeless European print and exhibition aesthetic. Only subtle `2px` softening is permitted on modal dialogs if needed.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 0px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried and gallery-quiet. Artwork images scale at most `1.01` with a gentle opacity veil on hover (`350ms`), while button color transitions complete in `200ms`. Layout-shifting animations and decorative loops are avoided, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  artwork-hover:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is bilingual (Vietnamese and English), poised, and understated—written like a private exhibition catalog rather than an e-commerce storefront. Titles use sentence or title case without exclamation marks, promotional hype, or emojis. Every bilingual switch updates text in place while preserving identical line counts and layout geometry.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
