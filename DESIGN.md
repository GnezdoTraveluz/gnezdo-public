---
name: Gnezdo
description: Boutique concierge design system for short-stay property management
colors:
  forest: "#2B3A2B"
  linen: "#F7F4EE"
  honey-gold: "#D9A65A"
  toasted-gold: "#A6692E"
  fern: "#5C7A5C"
  sage-mist: "#D8E3D2"
  stone-gray: "#5E6E5E"
  paper-white: "#FFFFFF"
  brick: "#B54343"
typography:
  display:
    fontFamily: "Onest, sans-serif"
    fontWeight: 700
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Onest, sans-serif"
    fontWeight: 600
    fontSize: "1.5rem"
    lineHeight: 1.2
  title:
    fontFamily: "Onest, sans-serif"
    fontWeight: 600
    fontSize: "1.125rem"
    lineHeight: 1.3
  body:
    fontFamily: "Onest, sans-serif"
    fontWeight: 400
    fontSize: "0.875rem"
    lineHeight: 1.55
  label:
    fontFamily: "Onest, sans-serif"
    fontWeight: 500
    fontSize: "0.75rem"
    letterSpacing: "0.04em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-default:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.linen}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    size: "min-height 36px"
  button-cta:
    backgroundColor: "{colors.honey-gold}"
    textColor: "{colors.forest}"
    rounded: "{rounded.md}"
    padding: "10px 18px"
    size: "min-height 40px"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.forest}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  card-default:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.forest}"
    rounded: "{rounded.xl}"
    padding: "24px"
  input-default:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.forest}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "36px"
---

# Design System: Gnezdo

## 1. Overview

**Creative North Star: "The Boutique Concierge"**

Gnezdo is a property management console for boutique hospitality operators — owners of small portfolios, hotel managers, and platform staff. The visual language reflects the work it serves: confident, calm, and quietly luxurious. Cream linen grounds every screen in warmth that hospitality carries without saying. Deep forest green-black ink does the typographic heavy lifting. A single honey-gold accent drives action and earns its place by being rare.

The system is product-first: design serves the operator's workflow, not the brand's ego. Bold, confident, operational. Every screen answers "what do I do here?" in the first fold. State colors map to actual booking and channel states — never decorative. Numbers lead with weight and tabular figures, never as a graphic flourish.

**Explicitly rejects** (from PRODUCT.md): generic SaaS purple gradients, legacy PMS grey accounting tables, the default Antd theme, and sterile B2B cold/utilitarian layouts. Linen + forest reads as boutique hospitality, not 2024 AI-default SaaS cream — the warmth is real, the heritage is real, the warmth earns its place by being paired with deep ink and saturated gold rather than floating on its own.

**Key Characteristics:**
- **Linen & Forest pair** — cream warmth earns confidence only because the primary ink is dark, weighted, deliberate.
- **Flat by default, layered on state** — no persistent shadows at rest. Cards rely on border + Paper White + sage tint for separation; shadows appear only on hover, focus, or active.
- **Status color carries meaning** — chart-1 (forest) = positive trend, destructive (brick) = negative, honey-gold = pending action. No decorative color.
- **Numbers lead** — financial figures, occupancy, and counts use `tabular-nums`, bold weight, and prominent size. Trends +/− follow status color.
- **Tactile + confident components** — buttons have a clear press; inputs have a deliberate focus ring; chips carry their state with weight.
- **Multi-locale as default** — RU/EN/UZ parity from the first component; line length, label weight, and number formatting tested across all three.

## 2. Colors: The Linen & Forest Palette

A warm cream ground, a deep forest ink, and one honey-gold accent. Status colors are state-mapped, never decorative.

### Primary
- **Forest Floor** (`#2B3A2B` — HSL 120° 14% 20%): The dominant ink. Headings, primary buttons, sidebar primary, dense table headers. Carries the brand's depth; never used as a background fill on a large surface.
- **Fern** (`#5C7A5C` — HSL 120° 14% 42%): Mid-tone forest for secondary buttons, focus rings, table row hover, and the "ring" token. Bridges primary and muted without losing the green family.

### Background
- **Linen** (`#F7F4EE` — HSL 38° 38% 95%): The body. Warm cream with a faint peach undertone. Saturated enough to read as boutique hospitality, restrained enough to disappear behind content.
- **Paper White** (`#FFFFFF`): The card and sidebar surface. Provides the contrast needed to make Linen feel intentional rather than AI-default. Sidebar stays Paper White — never Linen.

### Accent (CTA)
- **Honey Gold** (`#D9A65A` — HSL 40° 47% 60%): The single warm accent. Used on primary action buttons only ("Book now", "Publish", "Sync"). Appears at most once per screen. Gold is earned by being rare.
- **Toasted Gold** (`#A6692E` — HSL 30° 47% 44%): Honey Gold's hover and active state. Deeper, more grounded — never a separate accent.

### Neutral
- **Sage Mist** (`#D8E3D2` — HSL 110° 30% 88%): Borders, dividers, table row alternates, subtle backgrounds. Reads as a tinted neutral toward Forest, not as a "default gray."
- **Stone Gray** (`#5E6E5E` — HSL 120° 8% 40%): Muted foreground. Labels, secondary text, supporting copy. Lower chroma than Fern so it never competes with the primary ink.

### Status
- **Brick** (`#B54343` — HSL 0° 44% 44%): Destructive / negative trend / error. Warm red — paired with Linen it reads as "warning," not "alarm."
- **Forest Floor** is also the positive-trend color (via `--color-chart-1`). One family, two jobs: forest ink for action, forest chart for confirmation.
- **Honey Gold** is also the pending/awaiting-action color. Booking "pending sync" uses Honey Gold; booking "confirmed" uses Forest Floor.

### Named Rules

**The One Accent Rule.** Honey Gold appears at most once per screen. Its rarity is the point — gold that decorates is gold that fails.

**The State Is Color Rule.** Status colors map to operational states (booking, channel sync, availability) and never appear outside their state. Brick is never used as a button background; it is always state-coded text or chip.

**The Linen Earns Its Warmth Rule.** Linen stays because Forest Floor, Fern, and Honey Gold commit to the warm tone. Remove the gold and the green-dark, and Linen collapses into the 2024 SaaS-cream AI default — that's not us.

## 3. Typography

**Display Font:** Onest (with `sans-serif` fallback)
**Body Font:** Onest (with `sans-serif` fallback)
**Mono Font:** Geist Mono (loaded for code, IDs, and tabular figures when needed)
**Serif Fallback:** Georgia (declared for legacy / non-Latin rendering paths; never the primary face)

**Character:** Onest is a single humanist geometric sans with high readability at small sizes. Pairing discipline: one family in three weights (400, 500, 600/700). Tabular figures for all numeric data. The mono is reserved for IDs and code; never used for body text.

### Hierarchy
- **Display** (weight 700, size `clamp(2.25rem, 5vw, 3.75rem)`, line-height 1.05, letter-spacing `-0.025em`): Auth screens, marketing hero, and the rare empty state. Never on dashboards.
- **Headline** (weight 600, size `1.5rem`, line-height 1.2): Page titles, section headers. Single occurrence per page.
- **Title** (weight 600, size `1.125rem`, line-height 1.3): Card titles, table row primary, list-item primary.
- **Body** (weight 400, size `0.875rem`, line-height 1.55): All paragraph content. Cap line length at 65–75ch on long-form copy; this rarely applies to dashboards.
- **Label** (weight 500, size `0.75rem`, letter-spacing `0.04em`, optional uppercase): Stat-card labels, table headers, form field labels. Uppercase is reserved for labels and section headers — never used for buttons or primary content.

### Named Rules

**The Tabular Numbers Rule.** All financial figures, occupancy percentages, and counts render with `font-variant-numeric: tabular-nums` and weight 600+. Numbers are read at speed; figures must align in columns.

**The No Display In The Dashboard Rule.** Display size (≥ 2rem) never appears inside the dashboard surfaces. Operator screens lead with Headline + Title + bold tabular numbers. Display belongs on auth, marketing, and onboarding.

## 4. Elevation

The system is **flat by default, layered on state.** Surfaces separate through border + Paper White + Sage Mist tint, not shadow. Elevation appears only in response to a state change — hover, focus, active, modal, dropdown. At rest, no shadow.

This is the anti-SaaS-cream move. Resting shadows on every card are the 2014–2020 SaaS template; we do not use them. Where a real elevation is needed (modal, dropdown, popover), use one of three named tokens and stop there.

### Shadow Vocabulary
- **Resting Lift** (`box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05)`): Cards at hover only. Never at rest.
- **Hover Lift** (`box-shadow: 0 8px 24px -12px rgba(43,58,43,0.18)`): Brand-tinted elevation for primary surfaces that announce themselves as interactive on hover. Forest at 18% opacity, 24px blur, -12px y-offset — deeper and warmer than Resting Lift, still on the brand axis. Token: `--shadow-hover-lift`.
- **Active Lift** (`box-shadow: 0 4px 6px -1px rgba(0,0,0,0.08), 0 2px 4px -2px rgba(0,0,0,0.06)`): Buttons at active press. Modals at open.
- **Overlay Lift** (`box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)`): Dropdowns, popovers, command menus. The heaviest elevation in the system.

### Named Rules

**The Flat By Default Rule.** A surface at rest has no shadow. Period. If something needs to feel raised, give it a state that triggers an elevation token.

**The State-Layered Rule.** Hover + focus + active are mutually exclusive states; each carries its own elevation step (resting → hover → active). No surface jumps from flat to overlay without going through hover.

**The Border Is The Edge Rule.** Cards separate from the Linen body via `1px solid Sage Mist`. Drop the border, drop the surface — without it the card dissolves into the body and the hierarchy collapses.

## 5. Components

Six canonical components, each with a one-line character, then shape, color, and states. The Sidecar (`/impeccable/design.json`) holds the full HTML+CSS snippets for each.

### Buttons

**Character:** Tactile + confident. Press is felt. Hover is subtle. Disabled is unambiguous.

- **Shape:** Square corners softened (`border-radius: 6px`). Slightly tighter than `lg` so buttons feel anchored, not floating.
- **Default** (Forest Floor bg, Linen text): Primary commitment. Used for the dominant action on a screen. Hover: Toasted Gold border lightens by one tone (utility class `hover-elevate`). Active: Active Lift.
- **CTA** (Honey Gold bg, Forest text): Reserved for the single most important action — "Book now", "Publish listing", "Sync channels". One per screen, no exceptions.
- **Secondary** (Paper White bg, Forest text, Sage Mist border): For "Save draft", "Cancel", and supporting actions. Border carries the surface separation since white-on-white dissolves.
- **Ghost** (transparent bg, Forest text): Table-row actions, breadcrumb-style links. No border, no background until hover (subtle Linen tint).
- **Destructive** (Brick bg, Linen text): For delete / cancel-booking / revoke-access only. Never for warnings.
- **Sizing:** `min-height: 36px` (default), `40px` (CTA), `28px` (sm), `40px` (lg), `36px` (icon). Icon-only requires an `aria-label`.
- **Focus:** `outline: 2px solid var(--color-ring)` (Fern) with `outline-offset: 2px`. Never a glow; always a stroke.

### Cards

**Character:** Paper White rectangle, soft corners, border-bound. The surface every operator lives on.

- **Corner Style:** `border-radius: 12px` (xl token). Slightly more generous than buttons — reads as a surface, not a control.
- **Background:** Paper White. Always. Not Linen.
- **Border:** `1px solid Sage Mist`. The edge that defines the surface.
- **Shadow:** None at rest. Hover on interactive cards only (Resting Lift).
- **Internal Padding:** `24px` (xl token) on header, content, footer. Density-tuned tables and lists override to `12–16px`.
- **Title:** Title weight (600), `1.125rem`. No emoji in card titles.
- **Description:** Stone Gray, body weight, `0.875rem`. Only when the card has a descriptive subtitle.

### Inputs

**Character:** Paper White field, sage border, deliberate focus.

- **Shape:** `border-radius: 6px`, `height: 36px`.
- **Background:** Paper White at rest and on focus. Disabled: Sage Mist.
- **Border:** `1px solid Sage Mist`. On hover: Fern at 50% alpha. On focus: Fern solid.
- **Focus:** Fern ring (`box-shadow: 0 0 0 3px rgba(92,122,92,0.18)`) plus border shift to Fern. Never a glow-only state.
- **Error:** Brick border + Brick-helper text below. The Brick is a state-coded color, not a decoration.
- **Placeholder:** Stone Gray, weight 400. Maintains 4.5:1 against Paper White.
- **Disabled:** Sage Mist background, Stone Gray text, cursor not-allowed.

### Status Chip

**Character:** State-coded, weight-bearing. Status appears as a chip, not a colored word.

- **Shape:** `border-radius: 4px` (sm), `padding: 2px 8px`, label-sized.
- **State-graded colors:**
  - **Confirmed / active / synced:** Forest Floor text on Fern-tinted background (`Fern / 12% alpha`).
  - **Pending / awaiting sync:** Forest Floor text on Honey-Gold-tinted background (`Honey Gold / 18% alpha`).
  - **Cancelled / failed / blocked:** Brick text on Brick-tinted background (`Brick / 10% alpha`).
  - **Draft / informational:** Stone Gray text on Sage Mist.
- **Use:** Channel sync state, booking status, review moderation, user role. Always pairs with text (the chip is never color-only).

### KPI Stat Tile

**Character:** Number-forward, icon-anchored. The first fold of every dashboard.

- **Layout:** Title row (label + icon, top), value (large bold tabular number), supporting line (trend + comparator). Stack on mobile, side-by-side label+icon on desktop.
- **Label:** Label weight (500), `0.75rem`, Stone Gray, uppercase optional.
- **Value:** Title weight (600), `1.5rem`, Forest Floor, `tabular-nums`.
- **Trend:** Label size. Positive trend in Forest Floor (`+12%`), negative in Brick (`-3%`). Sign always present.
- **Sparkline:** Recharts Line, `stroke-width: 2`, no dots, no gradient fill. Stroke color follows chart-1 (Forest) or chart-2 (Sage Mist).
- **Card surface:** same Card rules apply. No special chrome.

### Navigation (Sidebar + Top Bar)

**Character:** Quiet chrome. Sidebar lives at Paper White so it doesn't compete with Linen body content. Top bar lives at Linen — same body.

- **Sidebar:** Paper White background, Sage Mist right border, `240px` width (collapsible to `64px`). Items: Ghost buttons stacked, Fern-tinted active state.
- **Top Bar:** Linen background, Sage Mist bottom border. Sticky. Contains breadcrumb, locale switcher, and user menu.
- **Locale switcher** is always visible in the top bar — never hidden in overflow, never moved to a profile menu.
- **Active state:** `background: Fern / 12%`, `border-left: 2px solid Forest Floor` (the only allowed side-stripe in the system, scoped to nav items only).

## 6. Do's and Don'ts

Concrete guardrails. Each PRODUCT.md anti-reference maps to a named Don't here. Audit test: if a design collapses to a generic 2024 AI-default template, it failed.

### Do:
- **Do** use Forest Floor as the primary ink and dominant action color. The deep forest is the brand.
- **Do** keep Honey Gold rare. Once per screen, on the dominant action only. Gold that decorates is gold that fails.
- **Do** commit to status color carrying state. Every booking, channel, and review state has a chip with text — never color alone.
- **Do** render all numbers with `font-variant-numeric: tabular-nums` and weight 600+. Figures align in columns; they read at speed.
- **Do** separate surfaces with Sage Mist border, not shadow. Shadow at rest is forbidden.
- **Do** test every screen in RU, EN, and UZ before shipping. Line length, label weight, and number formatting carry across all three.
- **Do** keep the Sidebar at Paper White so Linen body content carries the warmth.
- **Do** make the locale switcher visible at every breakpoint. Never in overflow, never in profile menu.

### Don't:
- **Don't** use generic SaaS purple gradients, Inter on white, or 3-up card grids as the default. PRODUCT.md anti-reference. The 2024–25 AI-template scaffold is not Gnezdo.
- **Don't** use legacy PMS grey accounting tables — tiny labels, dated inputs, infinite-scroll rows with no hierarchy. PRODUCT.md anti-reference.
- **Don't** ship the default Antd theme. The codebase uses Antd; the design must override its blue / Material-tone visual identity. Override the ConfigProvider tokens; never let Antd defaults show through.
- **Don't** ship sterile B2B cold/utilitarian layouts — no warmth, no hospitality sensibility. PRODUCT.md anti-reference. This serves hotels, not factories.
- **Don't** put a border-left greater than 1px as a colored stripe on cards, list items, callouts, or alerts. The only allowed side-stripe is the 2px Forest Floor active-state on nav items.
- **Don't** use `background-clip: text` with a gradient. Gradient text is decorative, never meaningful.
- **Don't** ship glassmorphism by default. Blur and translucent cards are reserved for overlay surfaces (modal backdrop, dropdown chrome) when the context demands.
- **Don't** stack identical stat-card grids forever. One KPI row is fine; a second row needs a different rhythm (table, chart, or activity feed).
- **Don't** put a tiny uppercase tracked eyebrow ("ABOUT", "PROCESS", "PRICING") above every section. One named kicker per page is voice; eyebrows on every section are AI grammar.
- **Don't** use numbered section markers (01 / 02 / 03) by reflex. Numbers earn their place when the section IS a sequence; they don't scaffold every page.
- **Don't** let headlines overflow their container at mobile. Test at every breakpoint. Cap display at `clamp(2.25rem, 5vw, 3.75rem)` and never exceed `6rem` ceiling.
- **Don't** use muted gray body text on tinted near-white. Linen is chroma 0.024; Stone Gray body text on Linen must hit 4.5:1 — verify before shipping.
- **Don't** animate layout properties for entrance effects. Reveal animations enhance an already-visible default; never gate content visibility on a class-triggered transition.
- **Don't** ship without `prefers-reduced-motion: reduce` honoring. Recharts has known animation defaults that must be tamed.