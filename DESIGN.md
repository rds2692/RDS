---
name: "Rangel Designs Studio"
description: "Editorial signal-poster system for clear digital decisions."
colors:
  signal-blue: "#0248e6"
  signal-blue-deep: "#082d9f"
  signal-orange: "#f65e12"
  signal-ink: "#111217"
  signal-cream: "#f6ede1"
  signal-cream-deep: "#e8dccd"
  signal-blue-soft: "#dbe5ff"
  signal-sand: "#efe3d5"
  signal-surface: "#fffaf4"
  whatsapp-green: "#25d366"
typography:
  display:
    fontFamily: "RDS Lato, Arial, sans-serif"
    fontSize: "clamp(4.2rem, 7.9vw, 8.9rem)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.075em"
  headline:
    fontFamily: "RDS Lato, Arial, sans-serif"
    fontSize: "clamp(3rem, 7.2vw, 7.7rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.065em"
  title:
    fontFamily: "RDS Lato, Arial, sans-serif"
    fontSize: "clamp(1.65rem, 3vw, 3.15rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.055em"
  body:
    fontFamily: "RDS Lato, Arial, sans-serif"
    fontSize: "1.07rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  label:
    fontFamily: "RDS Lato, Arial, sans-serif"
    fontSize: "0.64rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
rounded:
  square: "0px"
  pill: "999px"
spacing:
  page-gutter: "clamp(1rem, 4vw, 4.25rem)"
  grid-gap: "12px"
  compact: "1rem"
  panel: "1.4rem"
  section: "clamp(5rem, 10vw, 10rem)"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "0.85rem 1.15rem"
    height: "50px"
  button-ink:
    backgroundColor: "{colors.signal-ink}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "0.85rem 1.15rem"
    height: "50px"
  nav-cta:
    backgroundColor: "{colors.signal-orange}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "0.65rem 1rem"
    height: "43px"
  service-card-blue:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "{spacing.compact}"
  service-card-orange:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.square}"
    padding: "{spacing.compact}"
  price-card:
    backgroundColor: "{colors.signal-surface}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.square}"
    padding: "{spacing.panel}"
  input:
    backgroundColor: "{colors.signal-surface}"
    textColor: "{colors.signal-ink}"
    rounded: "{rounded.square}"
    padding: "0.7rem 0.8rem"
    height: "48px"
---

# Design System: Rangel Designs Studio

## Overview

**Creative North Star: "El cartel de señales"**

The interface works like a studio wall of signal posters: each surface makes one decision legible before the visitor moves to the next. Large black type, cropped geometric panels, and a narrow palette turn routes, services, and pricing into memorable signs rather than neutral containers.

The system is editorial and precise. It uses scale, placement, and a small number of strong color changes to establish hierarchy; body copy stays direct and operational. Human portraits interrupt the graphic field selectively, keeping the route system authored rather than corporate.

Depth is mostly flat. Chromatic blocks sit directly on paper or white; selected focal panels, portraits, and the floating WhatsApp control may lift away from the surface. Motion confirms interaction with short vertical shifts while respecting reduced-motion preferences.

**Key Characteristics:**

- Oversized, uppercase headlines with tight tracking and compressed leading.
- Cobalt-blue and orange fields anchored by cream paper and near-black ink.
- Square corners, straight rules, and hard color boundaries.
- Editorial cropping, portrait cutouts, numbered panels, and asterisk marks.
- Flat surfaces with selective elevation and short tactile movement.

## Colors

A high-contrast, signal-like palette uses cobalt for decision surfaces, orange for immediate emphasis, and warm cream for the reading field.

### Primary

- **Signal Blue** (#0248e6): The dominant decision and navigation color. Use it for page heroes, primary service panels, focus states, and large routing surfaces.
- **Signal Blue Deep** (#082d9f): A darker blue reserve for dimensional gradients and high-contrast blue-on-blue composition.

### Secondary

- **Signal Orange** (#f65e12): The action and interruption accent. Reserve it for primary calls to action, selected emphasis, and one decisive mark per cluster.

### Tertiary

- **Signal Blue Soft** (#dbe5ff): A pale blue field for supporting routes and quieter informational panels.
- **Signal Sand** (#efe3d5): A warm tertiary surface for step cards, inquiry prompts, and editorial interruptions.
- **WhatsApp Green** (#25d366): A channel-specific accent used only for WhatsApp contact controls.

### Neutral

- **Signal Ink** (#111217): Text, dark controls, footer fields, and the hard edge in the system.
- **Signal Cream** (#f6ede1): The default page field and contrasting type color on blue.
- **Signal Cream Deep** (#e8dccd): A muted panel tone for secondary sections and quiet cards.
- **Signal Surface** (#fffaf4): The form and price-card surface, slightly brighter than the page field.

### Named Rules

**The Signal Field Rule.** Every composition gets one dominant blue or neutral field; orange is an accent, not a second competing background.

**The Ink-on-Paper Rule.** Long reading surfaces stay cream or near-white with ink text. Saturated fields hold short lead copy, headings, or controls.

## Typography

**Display / Body / Label Fonts:** RDS Lato, Arial, sans-serif. One family carries the whole system. Weight contrast and scale create the editorial voice: black for compressed headlines, regular for readable prose, and bold uppercase for labels.

### Hierarchy

- **Display** (900, `clamp(4.2rem, 7.9vw, 8.9rem)`, `0.84` line-height, `-0.075em` tracking): Homepage hero statements and the largest campaign lines.
- **Headline** (900, `clamp(3rem, 7.2vw, 7.7rem)`, `0.86` line-height, `-0.065em` tracking): Section titles which function as editorial posters.
- **Title** (900, `clamp(1.65rem, 3vw, 3.15rem)`, `0.95` line-height): Card names, prices, and compact subheads.
- **Body** (400, `1.07rem` base editorial size, `1.75` line-height): Long-form reading, service explanations, and prose.
- **Label** (700-900, `0.56rem-0.8rem`, uppercase, `0.065em-0.15em` tracking): Navigation metadata, eyebrows, breadcrumbs, card indexes, and control text.

### Named Rules

**The One Voice Rule.** Do not pair another display face with RDS Lato; hierarchy comes from weight, scale, case, and placement.

**The Short-Shout Rule.** Use black uppercase type for headings, labels, and actions, never for paragraphs that require sustained reading.

## Layout

The shell is centered and capped at 1600px. Major content grids usually cap at 1360px, while editorial heroes may reach 1480px. Page gutters use `clamp(1rem, 4vw, 4.25rem)`.

Sections use generous vertical rhythm, commonly `clamp(5rem, 10vw, 10rem)`, with smaller support sections around `clamp(4rem, 9vw, 9rem)`. Panels sit in tight grids: service cards use three columns at desktop and `12px` gaps; pricing uses three columns; paths and process steps use two; blog and supporting routes adapt from three to two columns around 1000px.

The primary breakpoints are 1000px, 760px, and 520px. At 760px navigation becomes a menu, hero grids collapse toward one column, and card grids reduce density. At 520px controls become full-width when they form an action group, tables transform into stacked blocks, and headline scales are reduced for narrow screens.

### Named Rules

**The Tight Wall Rule.** Adjacent poster panels should feel assembled on one wall: small gaps, hard edges, and no isolated floating cards.

**The One Decision Per Row Rule.** Keep the dominant title, explanatory copy, and next action in one clear reading path before starting a competing visual field.

## Elevation & Depth

The default is flat, tonal layering. White and cream sections alternate with blue, orange, sand, and pale-blue fields; separation comes from color and alignment rather than ambient shadow. Interactive cards use a short upward translation on hover, while some surfaces gain a small saturation increase.

Elevation is selective. The floating WhatsApp control uses a hard ink shadow, the homepage portrait receives a soft directional cast, and occasional featured presentation panels use a deeper offset. These are focal interruptions, not a general card treatment.

**Shadow Vocabulary**

- **Floating contact** (`4px 4px 0 #111217`): The fixed WhatsApp contact control only.
- **Portrait cast** (`14px 18px 0 rgb(17 18 23 / 13%)`): Homepage character imagery where a directional break from the flat field is useful.
- **Featured panel** (`12px 12px 0 rgb(5 31 28 / 38%)`): Rare local or presentation panels that must read as pinned objects.

### Named Rules

**The Selective Lift Rule.** Do not give every card a shadow. Elevation marks a focal object or active interaction; ordinary panels stay flat.

**The Motion Confirms Rule.** Prefer a `2px-5px` vertical shift and short easing over zoom, bounce, or continuous decorative animation.

## Shapes

The default corner is square (`0px`). Rectangles, straight top borders, clipped polygons, hard color blocks, and one-pixel rules do most of the structural work. The pill radius (`999px`) is reserved for compact chips, jump links, and the circular mobile WhatsApp control.

Recurring forms include oversized numerals, white paper labels rotated slightly inside service cards, thin concentric circles, clipped portrait stages, and the RDS asterisk. These marks should remain sparse and functional rather than becoming repeated ornamental wallpaper.

### Named Rules

**The Cut-Paper Rule.** Prefer clipped, rotated, or overprinted shapes to rounded cards and soft floating containers.

**The Asterisk Signature Rule.** Treat `✳` as an RDS sign or punctuation mark, not as a generic bullet everywhere.

## Components

### Navigation

The sticky navigation is a cobalt field with the RDS wordmark at left, six editorial links, and an orange quote action at right. It is 88px tall at desktop and 72px at mobile. Inactive links are white at reduced opacity; hover and current-page states use cream. At mobile widths the links collapse into a labeled menu triggered by a square outlined control.

### Buttons

Buttons are uppercase, square, and at least 50px tall. The primary red-orange action and ink action use white text; the paper action uses ink text; WhatsApp uses green. Hover shifts the control upward by 3px and changes background saturation. Focus is a 3px cream outline with a 4px offset. Keep arrow marks as text glyphs and avoid adding icons unless they carry operational meaning.

### Service Cards

Service cards are poster panels rather than conventional cards: 490px minimum height, square corners, 16px padding, and no default shadow. Blue panels use white text; orange and muted panels use ink. The visual zone holds a large index, a white rotated category label, concentric line art, and an asterisk. Hover translates the whole card upward by 5px. The final card spans two columns at desktop when the system forms a five-card grid.

### Price Cards

Price cards sit on the bright surface with a one-pixel `#d8d5d0` border, square corners, and a 6px accent top edge. The featured plan receives a 2px blue border, an orange top edge, and a pale tint from its accent token. Payment metadata is small uppercase; the amount is black, tabular, and dominant. Included items use a color-matched asterisk, while exclusions remain inside a disclosure control.

### Forms

Form fields are square, 48px minimum height, with a one-pixel ink border and the bright surface background. Labels are bold and direct; helper copy stays small and muted. The multi-field grid collapses to one column at mobile. Focus uses the global cream outline. Submission is an explicit WhatsApp action, and the supporting status text explains what will happen without claiming a message was sent.

### FAQ Disclosures

FAQ rows are separated by thin ink rules and use native `details`. The summary is bold sentence case with a large blue plus sign at right. Open state rotates the plus 45 degrees; the answer remains within a readable 780px measure. Do not replace the native disclosure with a visually similar custom accordion.

### Editorial Link Cards

Directory and route cards use hard color fields, small uppercase metadata, a large title, and a trailing arrow. Hover translates upward by 4px-5px and either saturates or changes the field. These cards should be used for named routes, not for dense explanatory content.

## Do's and Don'ts

### Do:

- **Do** use Signal Blue as the dominant decision field and Signal Orange as the action accent.
- **Do** keep ordinary panels square with `0px` radius and use `999px` only for chips, jump links, and the mobile contact control.
- **Do** use RDS Lato 900 at large sizes with negative tracking for headlines.
- **Do** alternate cream and bright surfaces to create reading rhythm before adding elevation.
- **Do** preserve the short `2px-5px` interaction lift and reduced-motion fallback.
- **Do** use portrait cutouts, numbered panels, and asterisks as selective RDS authorship.

### Don't:

- **Don't** introduce a second display typeface or replace uppercase headings with soft editorial serif conventions.
- **Don't** turn every card into a rounded, floating container with an ambient shadow.
- **Don't** use orange as a large background when blue or a neutral field already carries the decision.
- **Don't** set long paragraphs in black uppercase or use tracking designed for labels on body copy.
- **Don't** add glassmorphism, glow, gradient text, or decorative blur outside the existing directional imagery treatment.
- **Don't** repeat the asterisk as a bullet for every list item; reserve it for authored signs and included-feature marks.
