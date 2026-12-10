---
name: wuntab-design
description: The Wuntab marketing-site design system and copy rules. Load before touching anything visual or any public copy in this repo. Covers palette, type scale, spacing, section patterns, motion, allowed numbers, and the do/don't list. Pairs with the frontend-design skill in this folder.
---

# Wuntab design system

Read `.claude/skills/frontend-design/SKILL.md` first for general craft. This file is the
Wuntab-specific brief. Where the two disagree, this file wins.

Owner: Marawan Elkabany. Every visual change ships as a preview he can react to.
Copy is draft until he says otherwise.

## 0. Design pass, 2026-10-07 (overrides sections 3 to 7, 9 and 10 where they conflict)

The owner's brief for the design pass, as built. The older sections below are kept for
their reasoning. Where they disagree with this section, this section wins.

- **Type (Archivo since 2026-10-07; Bricolage Grotesque is retired):** Archivo through
  `next/font/google`, variable weight plus the width axis (`axes: ["wdth"]`).
  H1 and H2: weight 750, width 110%, tracking -0.025em, line-height 1.02 (H1) and 1.05 (H2).
  H3 and card titles: weight 650, width 104%, tracking -0.01em.
  Body, buttons, inputs, nav and FAQ: width 100%, tracking 0; body 400 at line-height 1.5,
  buttons and nav 500 to 600. Sizes: H1 34px at 390 to 70px at 1440, H2 30px to 50px, H3
  22px, body 16px on phones and 18px on desktop, small 14px. The H1 runs at most 4 lines
  at 360 and 3 at 1440. **Five text sizes site-wide, no more:** `text-display`, `text-h2`,
  `text-h3`, `text-body`, `text-small`. No arbitrary `text-[…]` sizes. Fallbacks are
  metric-matched Arial faces per role (body, 500, 600, card titles, headlines), declared
  in `globals.css`, so nothing re-wraps when the font loads. `tests/design.spec.ts` checks
  all of it.
- **Color:** near-black text `--ink #1D1D1B` on white; secondary text is ink at 85%. One warm
  neutral for panels, `--ticket #F5EFE6`. One accent, saffron, for buttons and the hero art
  panel. The logo keeps its navy (`--navy #13213C`) as its own color. Dark panels use ink.
- **Shape:** panels 20px on phones, 24px from lg (`Panel` in `components/section.tsx`).
  Buttons 14px radius, at least 44px tall. No sawtooth tickets any more.
- **Spacing:** 64px between sections on phones, 80px from 640px, 112px from 1024px. White
  sections carry half the gap on each side. Gutters 16px on phones, 32px, then 48px.
- **Homepage, in this order and nothing else:** hero (centered headline, one line, a
  "Your restaurant's name" input with Get Started that goes to the /contact form as a
  call request with the name filled in, then the storefront phone next to the orders board on a saffron panel);
  outcome tabs (More direct orders, More repeat customers, Less busywork: a soft panel with
  one screenshot and up to three short lines); four product panels (online ordering,
  delivery, catering, order management); how it works in three steps; one pricing card
  matching `/terms`; What we believe (`src/lib/beliefs.ts`, renders nothing while
  `[OWNER TO WRITE]` is left); FAQ; final call to action. Customer stories
  (`src/lib/stories.ts`) render only with real entries. The lifecycle walkthrough,
  capability lists and integrations live on `/how-it-works` and the product pages.
- **Less text:** visuals plus at most one line each. No section has more than three short
  lines of body text on a phone. Homepage under 10,000px tall at 390 (tested).
- **Mobile (360, 390, 430):** the header always shows the logo, Get Started and a menu icon;
  the menu opens full screen with an accordion per Product group, then Solutions and Company
  (section 0f). Rows of cards use `.snap-row`
  (scroll snap, next card peeking) below lg. No horizontal page scroll at any width.
- **Visuals:** every frame goes through `src/lib/catalog.ts` and
  `src/lib/shot-placements.ts`, so `docs/marketing-site/SHOTS.md` stays complete. Missing
  files are hidden on production and shown as placeholders on previews. Photos may be
  licensed stock, recorded in `ASSETS.md`; screens inside photos must be real WunTab UI.
- **Buttons say Get Started** (it books a call), not "Book a call", since 2026-10-02.

## 0b. Layout pass, 2026-10-11 (overrides section 0 where they conflict)

- **Phone legibility comes first.** Under 768px a desktop or tablet screenshot never
  shows its whole frame. It shows a focal crop about 440–480px of the source wide,
  defined per shot in `phoneCrops` in `src/lib/catalog.ts` (with the capture's body-text
  size), so screenshot text renders at 9px or more at 360. Crops are cut from the same
  file at display time (`.shot-view` in `globals.css`); files are never edited. The
  kitchen display at 390 shows about two tickets at close to real size. Tested.
- **Palette:** white, ink `#1D1D1B`, the logo navy `#13213C`, saffron. The beige is gone;
  one cool light neutral, `--mist #E6E9EF`, for hairlines and hover fills only. No
  shadows on cards or frames (the mega-menu overlay keeps one).
- **Shape:** media frames and panels 20px; buttons and inputs 12px; list rows square.
- **Homepage, top to bottom:** hero (since 2026-10-13: a live phone drawn in HTML and
  CSS on the saffron panel, wider than the text column. It orders from the demo
  restaurant and the order lands on the kitchen display beside it; on phones the phone
  never turns over: it holds on the confirmation and loops, and the kitchen band below
  shows the display. See section 9); outcome tabs with no card
  (desktop: lines left, screenshot right; phone: label, lines, crop); the kitchen band,
  the page's one bold moment (logo navy, the kitchen display large, one headline, one
  line); product rows between thin rules (title, one line, link, a small real crop where
  one exists); how it works (three steps joined by a line, saffron markers, a vertical
  list on phones); pricing (the only card: white, 1px ink border, the big $0); FAQ; the
  final call to action as a saffron band with ink text. No swipe rows anywhere.
- **Product pages:** the same crops; steps as a vertical numbered list on phones;
  "What's included" as a plain two-column list with small saffron markers.

## 0c. Built visuals, 2026-10-13 (overrides 0, 0b and 10 where they conflict)

- **No screenshots, no photos, no video.** Every visual is built in HTML and CSS from real
  text and shapes, in the hero phone's language: the same phone frame, the storefront's
  and the kitchen display's own colours, type and labels, and the demo restaurant's real
  dishes and prices. The set lives in `src/components/visuals`:
  - the delivery, catering and storefront phones
  - the kitchen board on a tablet
  - the dashboard card, captioned "Demo restaurant"
  - the search result, with no search engine's logo or name
  - the receipt, with the hero's arithmetic
  - the delivery flow diagram

  Data lives in `src/lib/demo-data.ts` and `demo-order.ts`. The screenshot pipeline
  (catalog shots, `SHOTS.md`, `public/shots`, frames, crops, placeholders) is gone.
- **Never draw a screen the product doesn't have.** Check the product repo first.
  - The catering phone is the real enquiry form, because the product has no catering
    checkout.
  - The delivery phone says "Tip", not the provider's word for its drivers.
- **One visual per section, and every section is a headline, at most two short lines and
  that visual.** Anything longer goes into the FAQ. Product pages:
  - the hero with its visual (and /delivery's flow diagram)
  - Works with, as one row of links
  - the FAQ, which carries "What's included?" and the steps
- **Motion** (rebuilt 2026-10-14: the timer-and-lock player never started in Safari on
  iPhone):
  - Each story is CSS @keyframes, generated by `scripts/motion.mjs` from
    `scripts/motion-spec.mjs` into the CSS modules. Edit the spec, run `npm run motion`;
    a test fails if the generated block is stale or its steps differ from a component's
    `STEPS`. No JavaScript tick and no site-wide lock.
  - `src/components/visual-player.tsx` starts it on mount and pauses it only while the
    visual is fully off screen (IntersectionObserver, last entry of each callback). It
    plays once, then holds the final state. Only the hero loops.
  - Reduced motion (2026-10-14: many iPhones have it on, and stills read as a broken
    demo): the same stories run on the same timings, as 150 ms opacity crossfades.
    A screen that slid in fades in where it lands, and the hero phone's turn is a
    crossfade. A scroll is a 150 ms dip: out, a jump while invisible, back in. A
    transform changes only while its element is at opacity 0 (tested). The spec says what each transform track becomes
    (`reduced: { hold, show }`); the generator refuses a transform track without it.
    The `chromium-reduced-motion` Playwright project runs the visuals spec this way.
  - A pause button on anything over five seconds.
  - Transform and opacity only, no layout shift.
  - The CSS is written from the end backwards: with no rule, everything shows its last
    step.
  - `?debug=motion` on any page lists each visual's play state, its observer's last
    `isIntersecting` and its step. Tests seek the animations with the Web Animations API
    (`tests/motion.ts`).
- **Phones at 390:** every visual is full width with 16px gutters, and its text renders at
  9px or more. Inside a device `--k` never drops below 0.6429px, so the device lays out
  narrower instead of shrinking its text.
- **Homepage on phones:**
  - The outcomes are tabs at every width: one panel at a time, tap to switch, the active tab underlined, no swiping.
  - The product rows are text only below 768px.
  - The homepage stays under 7,000px at 390 (tested).
- All of the above is tested in `tests/visuals.spec.ts`.

## 0d. Competitive upgrade, 2026-10-13 (overrides 0 to 0c, 3, 7, 8 and 12 where they conflict)

- **Two greys.** `--ink` (#1d1d1b) and `--ink-muted` (#6e6e6d, 64% ink on white: 5.1:1 on
  paper, 4.8:1 on warm). No other grey, no Tailwind grey utility, no `ink/NN` opacity. On
  dark grounds the footer's two values serve: paper at 80% for text, paper at 15% for rules.
  Hairlines and light fills stay `--mist`. Scrims inside visuals are ink at an opacity.
  Tested in `tests/upgrade.spec.ts`.
- **One warm.** `--warm` (#faf7f2) is a section background (`Section tone="warm"`), on at
  most two sections a page. The homepage uses it once, for the calculator; product and
  solution pages for "What's included".
- **Homepage hero:** the trust line over the headline (saffron dot, then "$0 for the
  restaurant · No lock-in · Your customers, your data") and the small $0 card under the
  name field. Nothing else in the hero changes.
- **Savings calculator** (homepage, between products and how it works): orders a week and
  average order, both empty until the owner types; the result is "Between $X and $Y" a
  year at 15% and 30%, with the assumption under it. 15–30% is an allowed number, as the
  apps' published commission on delivery orders (sources in COPY.md, never named on the
  site). Real text, no library.
- **Product pages** follow one template: hero with its visual, how it works (the steps
  and one built visual: `StepFlow`, the delivery flow, or the kitchen board), what's
  included (a two-column list, on warm), the proof slot, works with, FAQ, final band.
- **Proof** comes from `src/lib/stories.ts` only: the homepage row and each product page's
  slot. Empty stays empty, with no demo fallback.
- **Pages:** /integrations, four /solutions pages, /about and /contact. Navigation:
  Product, Solutions, How it works, Pricing, Company (About, Contact). Footer: Product,
  Solutions, Company, Legal.
- **Forms:** the hero's name field, and /contact, which posts to `/api/contact` and emails
  hello@. That is the one API route. Its key is `CONTACT_EMAIL_API_KEY`, the site's own,
  never the product's. Get Started still books a call everywhere; the final band and the
  footer add "Or send a message".
- **Final band:** heading, button, then "20-minute call. We show WunTab on your own menu.
  No pressure." and the link to /contact.
- **Height:** the homepage stays under 7,000px at 390 with motion and with reduced motion
  (tested). Anything new on a page means something else leaves or shrinks.

## 0e. Filling the dead ends, 2026-10-13 (adds to 0d)

- **Secondary product pages:** /online-menu, /upsells, /loyalty, /kitchen-display,
  /menu-management and /payments.
  - They use the product template. Each has one visual in the hero, and its steps listed in
    How it works (/payments has its flow there).
  - Since 2026-10-20 they're in the Product menu like every built page (owner, reversing the
    2026-10-13 rule that kept them out), and still in the footer and their parents' Works with.
- **Works with always links.** A product without a page is left out, never shown unlinked.
  Restaurant Listings is gone.
- **Say only what the product does** (check the product repo first):
  - Sold-out dishes come off the menu; there's no "Sold out" label.
  - Add-ons are the restaurant's picks plus most-ordered dishes, under "Goes well with". No AI.
  - The only customer texts are the confirmation and the cancellation.
  - Payments describe the intended model (owner, 2026-10-13): each restaurant is paid through
    its own merchant account with our payment partner, and WunTab's 5% comes from the
    customer. Both are build commitments in REGISTER.md. The payment partner is never named
    (tested on every page; the privacy policy is the one exception).
  - Loyalty is a build commitment (REGISTER.md): outcome-level words only.
- **Homepage:** founding restaurants ("We're new. That works in your favor.") hold the customer
  row's slot. The FAQ left the homepage.
- **/pricing:** WunTab next to a delivery app, a real table, every cell sourced in COPY.md, no
  app named.
- **/about:** the owner's beliefs. The founder section is the one place besides the hero dish
  where a photo may appear, and only once `src/lib/founder.ts` is filled.
- **Demo link (2026-10-19):** "See a live restaurant" (with a new-tab icon and "Demo restaurant")
  opens demo.wuntab.com in a new tab. On by default; `NEXT_PUBLIC_SHOW_DEMO_LINK=false` hides it.
  It sits under the hero's $0 card, in the mobile menu, the phone footer, the final band, the
  homepage products and /restaurant-websites (`src/components/demo-link.tsx`).
- **Phones (2026-10-19):** the footer is closed groups (the mobile menu's: five since 2026-10-20);
  the homepage products are cards to swipe, the one horizontal scroller on the site.

## 0f. Header menus, 2026-10-20 (option A, the "WunTab submenu options" canvas)

- **One list:** `productGroups` in `src/lib/catalog.ts` holds every built product page, in order,
  under three headings (owner, 2026-10-21):
  - "Your website": Restaurant Websites, Online Menu, Restaurant SEO, Loyalty Program;
  - "Your orders": Online Ordering, Delivery, Catering, Recommended Add-ons, Payments;
  - "Your kitchen": Order Management, Kitchen Display, Menu Management, Integrations.

  The 2026-10-20 headings ("Sell directly", "Get found and come back", "Run the restaurant") read
  too much like a competitor's: no verb-plus-outcome headings. The page once called
  "Loyalty & Rewards" is "Loyalty Program" (still /loyalty).

  The desktop Product menu, the phone menu, the desktop footer and the phone footer all read it,
  so they can't drift. The footer is those three, then Solutions and Company. An unbuilt page stays
  out everywhere, and a test fails if a built page is in no group.
- **Icons:** one thin navy line icon per product and solution page, the owner's 17, drawn for
  WunTab, in `src/components/nav-icon.tsx`.
  - **How they're drawn:** inline SVG in JSX, with no icon library and no
    `dangerouslySetInnerHTML`. viewBox 0 0 24 24, stroke `currentColor` at 1.75, round caps and
    joins, `aria-hidden`.
  - **Colour:** navy, never saffron.
  - **Size:** 20px in the desktop menus, 22px in the phone menu.
  - **Where:** only in the menus.
- **Desktop Product panel:**
  - **Layout:** the three groups as columns, then the demo card. The card is 300px from 1200px and
    240px from 1024 to 1199, so no name wraps. Below 1200px the columns sit 16px apart (24px from
    1200), so every description fits in two lines at 1024.
  - **Rows:** at least 44px, with the icon 20px, a 12px gap, and the name in the small size (14px)
    at weight 500.
  - **Descriptions (2026-10-21):** under each name, the page's one line from the catalog (`blurb`),
    in the small size, ink-muted. The icon sits on the name's first line. Names never wrap from 1024
    to 1440; a description takes one or two lines. The descriptions don't count toward a column's
    width (`contain: inline-size`), so the names alone set it. The panel is 562px tall at 1280.
  - **Headings:** the small size, weight 600, ink-muted.
  - **Type sizes:** every piece of menu text is on the five sizes (owner, 2026-10-20). The card's
    title is the body size, and the rest is small. A test opens each menu and checks.
  - **Nothing else in a row:** no "New" badges, no numbers.
  - **Bottom row:** under a hairline, "New to WunTab?" (muted), then "See how it works" and
    "Pricing", each with a drawn arrow.
- **Demo card** (`DemoCard` in `demo-link.tsx`):
  - **Card:** panel #F7F3EC, radius 16.
  - **Photo:** `public/demo/photos/pepperoni-pizza-900.webp` at 300×150, lazy.
  - **Text:** "Demo restaurant" (small, muted), "Palm&Stone Pizza", "Order like a guest and see what
    your customers get. Orders here aren't real.", and "See a live restaurant" with the new-tab
    icon.
  - **Behaviour:** opens in a new tab. Absent while the demo link is off.
- **Phone menu:** the three groups as accordions, rows 48px, icons 22px, names only. Before Get Started, a
  compact demo row (`DemoRow`): an 88px thumbnail, "Demo restaurant · Palm&Stone Pizza", and
  "See a live restaurant ↗". The first line goes to two lines, with the dot hidden, below a 394px
  screen. It's in the small size: 13px there showed up as a sixth size.
- **Solutions menu:** each page with its icon (storefront, stopwatch, fork and knife, two pins)
  and its one line.
- **Keyboard:** focus opens a menu, Tab goes into it, Escape closes it and returns focus to its
  button (it stays closed). No arrow keys: Tab and Escape are enough (owner, 2026-10-20).
- **Closing (2026-10-21):** the header stays mounted across client-side navigation, so every menu
  closes itself when a link in it is chosen and when the route changes.
  - **Phone menu:** a client wrapper around the native `<details>` (`mobile-menu.tsx`) does this, closing its groups too. Escape
    closes it and focuses the menu button.
  - **Desktop panels:** focus goes back to the button only after Escape.

## 0g. Pricing clarity and the call form, 2026-12-10 (overrides 0, 0b, 0e and 6 where they conflict)

- **Plan cards (home "What it costs you" and /pricing), PR #72:** two cards, Standard
  $99/month and Plus $199/month, from `copy.pricing.plans`, drawn by
  `src/components/price-card.tsx` (`[data-plans]`, each `li[data-plan]`). The Plus list
  starts with "Everything in Standard, plus:". Cards: white, 1px ink border, 20px radius,
  no shadow, no "Most popular" label. Stacked on phones, Standard first; side by side from
  md. No comparison table. They replace #71's three fee cards ($0 · No commission · 5%),
  which never shipped. These are the only cards on the homepage.
- **Under the cards:** one note line (`copy.pricing.note`, `p[data-plans-note]`): "Customers
  pay a 5% service fee at checkout, shown before they pay. No setup fee. No commission.
  Cancel anytime." Then Get Started, then the receipt showing where the 5% goes. On the
  homepage the receipt shows from md only (`visualFromMd`), so the phone page stays under its
  height ratchet at 375 (`tests/phone.spec.ts`); /pricing shows it at every width.
- **Hero trust line:** "Plans from $99 a month · No commission · No setup fee". Three lines
  below 340px, two from 340 to 519, one from 520 (`tests/trust-line.ts`). This overrides the
  "$0" trust line and the $0 card in 0d and 0e.
- **Never** "commission-free"; say "No commission".
- **Step 2 of how it works:** "Orders go into your POS and print on your kitchen printer."
  Nothing may say or show that WunTab supplies a tablet or other hardware. Alt text says
  "screen", not "tablet". The kitchen display visual stays: it is a screen the restaurant owns.
- **Call form (`/contact?intent=call`):** name, phone, restaurant (required), then email and the
  message (optional; the message keeps its prefilled line). The phone takes digits only, at most
  10, shown as (305) 555-0123; a pasted "+1 (305) 555-0123" keeps the 10 digits. A part-typed
  number shows "Enter all 10 digits"; the server refuses anything but 10 US digits. Plain
  `/contact` keeps email required and phone optional. Both forms' rules live in
  `src/lib/contact.ts` (`contactForms`).

## 1. What we are designing for

**Wuntab** builds and runs an independent restaurant's own website with online ordering.
One vendor: the site, getting found on Google, the ordering, checkout, and orders
printing straight into the kitchen through the POS they already own (Clover first).
Not self-serve. Every restaurant is onboarded by hand. The only thing this site has to
do is get an owner to book a call.

**Reader:** an independent restaurant owner. Often family-run, busy, not technical,
burned by agencies and apps before, losing a big cut of each order to delivery
marketplaces. They read this on a phone between rushes. Write and design for a smart,
tired person.

**The one idea that drives the page:** most restaurant websites hide the menu behind
code Google cannot read, so the restaurant is invisible for "biryani near me". On a
Wuntab site Google can read every dish and every price. We promise the inputs (Google
can read everything). We never promise the outputs (rankings). That honesty is the brand.

**Voice in one line:** the restaurant keeps the money, the diner gets a fast honest
checkout, and Google finally sees the menu.

**The enemy, as a category only, never by name:** marketplaces that take a commission
and own the customer, and website builders whose sites Google can't actually read.

## 2. Why the old page looked generated

The previous build used a cream page, a terracotta/brick accent, six identical rounded
cards, an eyebrow label over every heading, system font at weights 400/500, and a
"stat + small label" hero. The frontend-design skill lists cream + terracotta + card kit
as the single most common tell of an AI page. Treat the old palette and layout as
retired. Do not reintroduce them.

## 3. Palette

**Brand pass, 2026-10-20 (owner, option B of the "WunTab brand and color audit"):
navy is the one dark, saffron is the one accent, and one warm neutral replaces the
cool grey.** Define colors in `src/lib/brand.ts` and `src/app/globals.css`; never
hard-code a hex in a component. The product visuals' insides (the restaurant's and
the dashboard's own screens) keep their own colors, including the old cool grey as
`--vis-mist`; everything around them follows this table.

| Token          | Hex       | Use |
|----------------|-----------|-----|
| `paper`        | `#FFFFFF` | Page background. |
| `ink`          | `#1D1D1B` | All text on light surfaces (16.9:1 on paper, 15.3:1 on panel). Never a fill. |
| `ink-muted`    | `#6E6E6D` | Secondary text and control borders (5.1:1 on paper, 4.6:1 on panel). |
| `navy`         | `#13213C` | The one dark: the logo tile, the kitchen band, the footer, every dark-filled button (white text, 16.0:1). |
| `navy-deep`    | `#0B1528` | Hover on navy buttons. |
| `saffron`      | `#F4A83A` | The one accent. Fills only buttons (with ink text), the hero panel and the final band. Never a text color on white (2.0:1). |
| `saffron-deep` | `#E2962C` | Hover on saffron buttons. |
| `panel`        | `#F7F3EC` | The one warm neutral: the panels behind the visuals and the toned sections (at most two a page). Replaced `mist` #E6E9EF and `warm` #FAF7F2. |
| `rule`         | `#E8E1D5` | Hairlines and dividers. |

- The footer is navy: links white, secondary text white at 75% (9.5:1).
- Step numbers ("How it works", the product flows) are navy outline circles with navy
  numerals, not saffron.
- On navy, the focus ring is saffron (8.0:1) and the logo tile is saffron.
- Every text and background pair is listed in `textPairs` (brand.ts) and must meet
  WCAG AA: 4.5:1, or 3:1 for large text. `tests/design.spec.ts` checks the list and
  scans every page's real text against what's behind it.
- No gradients anywhere. No tinted near-blacks. The old beige `#F5EFE6` stays out.

## 4. Typography

**Superseded 2026-10-07: the face is Archivo (see section 0).** The notes below are kept
for their reasoning only. The old wordmark lettering is preserved as SVG outlines in
`src/components/logo.tsx`, so the logo never depends on the page font.

Formerly one family: Bricolage Grotesque (variable, Google Fonts) loaded with
`next/font/google`, `display: "swap"`, preloaded, subsets `latin` only. If Lighthouse
mobile performance drops below 95 because of the font, reduce the axes or weights loaded
before you drop the font.

Weights: 400 body, 500 buttons and nav, 700 headlines and stats. No 600.
Numbers always `font-variant-numeric: tabular-nums`.

Type scale (base 17px, tuned steps, mobile to desktop via `clamp`):

| Role      | Size                              | Line height | Tracking | Weight |
|-----------|-----------------------------------|-------------|----------|--------|
| display   | `clamp(2.625rem, 7.5vw, 4.75rem)` | 1.02        | -0.025em | 700    |
| h2        | `clamp(1.875rem, 4vw, 2.75rem)`   | 1.1         | -0.015em | 700    |
| h3        | `1.25rem`                         | 1.3         | -0.005em | 700    |
| stat      | `clamp(3.5rem, 10vw, 6.5rem)`     | 0.95        | -0.03em  | 700    |
| lead      | `1.25rem`                         | 1.5         | 0        | 400    |
| body      | `1.0625rem` (17px)                | 1.6         | 0        | 400    |
| small     | `0.9375rem`                       | 1.5         | 0        | 400    |
| button    | `1rem`                            | 1           | 0        | 500    |

Line length: body max 62ch, lead max 48ch, display max 14 words.
Sentence case everywhere. No all-caps. No letter-spaced eyebrow labels above headings.
No single-word color accents inside a headline. Headlines are full sentences a person
would say out loud.

## 5. Spacing, layout, shape

- Base unit 4px. Use only 8, 12, 16, 24, 32, 48, 64, 96, 128 for vertical rhythm.
- Container `max-width: 1120px`; gutters 20px mobile, 32px from 640px, 48px from 1024px.
- Section padding: 80px top and bottom on mobile, 128px on desktop. Adjacent sections
  with the same background get a single hairline (`mist`), not a double gap.
- Everything is left-aligned. Center only the final CTA band.
- Radius: 8px buttons and inputs, 16px screen frames and tickets. Nothing else rounded.
  A ticket gets a sawtooth bottom edge via CSS mask. It is the one decorative shape on
  the site because it means something (orders print in the kitchen).
- Shadow: only under elevated screens and tickets:
  `0 1px 2px rgba(19,33,60,.06), 0 16px 40px -16px rgba(19,33,60,.22)`.
  Plain content never gets a shadow or a border box.
- Grid: 12 columns desktop. Text columns take 6 or 7 of them, never all 12.

## 6. Section patterns, in order

Every section answers one question the owner has. Section content lives in
`src/lib/copy.ts`. Sections are server components. Native `<details>` for FAQ and the
mobile menu stays.

1. **Hero.** Question: what is this. Text only, left-aligned, seven columns wide:
   a plain headline, one sentence under it, one saffron button, one underlined text
   link to the next section. No image, no stat, no card.
   Headline: see `src/lib/copy.ts`. Never claim Google can't run JavaScript.
2. **What Google sees.** The heading and the AI line only, left as they are until the
   redesign replaces the section. It is no longer the page's centerpiece.

   **Withdrawn 2026-10-02:** the 220 vs 0 proof tickets. Their measurement method is not
   documented anywhere in this repo (an earlier commit called 220 "an illustrative count, not
   a live restaurant"), so the owner took them off the page with nothing in their place. Do
   not bring back the tickets, the 220, the 0, the dish checklist or the "Measured September
   2026" footnote without a re-measurement whose method and raw output are committed to the
   repo, and the owner's approval.
3. **Here's the problem.** Three short paragraphs in a single text column beside the
   heading. Not cards. Search, invisible menu, apps take a cut and keep the customer.
4. **How it works.** A true sequence, so numbers 1, 2, 3 are earned. One row each,
   text left, a product screenshot or framed detail right. We build the site, orders
   print in your kitchen, you keep the money.
5. **What you get.** A two-column checklist with short plain lines. Not six identical
   cards. Group under two headings: "Getting found" and "Taking orders."
6. **What it costs you.** Two plan cards (owner, 2026-12-10): Standard $99 a month and
   Plus $199 a month. Stacked on phones, Standard first; side by side from md. The Plus
   list opens with "Everything in Standard, plus:". One note line under both cards (the
   customer's 5% at checkout, no setup fee, no commission, cancel anytime), the button,
   the receipt. No comparison table on phones, no "most popular" label. See section 8.
7. **What we don't promise.** A small, quiet text block. We can't guarantee the top
   spot on Google. We can make sure Google can read every dish. That is what we promise.
   This section is brand. Keep it.
8. **FAQ.** Native `<details>`. Five to seven questions in the owner's words.
9. **Final CTA band.** Dark `ink` background, one headline, one saffron button, the
   email address as plain text under it.
10. **Footer.** Lockup, email, Terms, Privacy, © Wuntab. Nothing else.

## 7. The call to action

One action on the whole site: book a call. Same label everywhere, in the header,
hero, pricing, and final band. Label: **"Book a call"** (fallback "Talk to us").
The href is `demoHref` from `src/lib/site.ts`, driven by `NEXT_PUBLIC_DEMO_HREF`
(Marawan will point it at his scheduling link); by default it is the /contact form as a
call request, `/contact?intent=call` (2026-10-19: the old mailto fallback did nothing
on phones without a mail app). The header
button is visible on mobile too, not hidden behind the menu. No forms, no API routes,
no chat widgets, no exit popups, no sticky bars.

Button spec: saffron fill, ink text, 8px radius, 16px vertical and 24px horizontal
padding, weight 500, hover darkens saffron 8%, focus ring 2px `ink` offset 2px.
Secondary action is a plain underlined text link in `ink`, never a ghost button.

## 8. Numbers, claims, and pricing

Only these numbers may appear on the site. Never invent another.

| Allowed                                                      | How to say it                                   |
|--------------------------------------------------------------|-------------------------------------------------|
| 3 taps and 2 fields from menu to payment                     | "Three taps and two boxes to pay."              |
| $99 a month (Standard), $199 a month (Plus), owner 2026-12-10 | "Standard is $99 a month and Plus is $199 a month." |
| 500 (Standard) and 2,000 (Plus) marketing texts a month     | "500 marketing texts a month"                   |
| One text is up to 160 characters; longer counts as two, with a picture three | The owner's FAQ answer, word for word |
| 5% online service fee, paid by the diner at checkout         | "They pay a 5% service fee at checkout. It's shown before they pay." |
| 15% default tip with "None" always visible                   | "Tip starts at 15%. No tip is always an option."|
| Marketplaces often take 20 to 30% of an order (from the brief) | Category claim with "often" or "up to". Never a named company. Confirm with Marawan before publish. |

**Pricing (owner decision, 2026-12-10, replaces 2026-09-05):** two plans, Standard
$99 a month and Plus $199 a month. Both: no setup fee, no commission, month to month,
and the customer pays a 5% service fee shown at checkout. Plus adds the restaurant's
own app in the App Store and Google Play, push notifications, and 2,000 marketing texts
instead of 500. Never say "free for the restaurant", "$0 for the restaurant" or "you
pay nothing" again; `npm run honesty` fails on them and on any other monthly price or
text allowance. Do not mention yearly billing or existing restaurants' terms. Do not
write "commission-free" or "no fees". The CTA on pricing is "Get Started".

Never: a monthly dollar amount other than $99 and $199, customer counts, testimonials, quotes, logos of
restaurants, "trusted by", "#1", ranking promises, "guaranteed", star ratings,
review schema, countdowns, or "only N spots left".

Removed from the table on 2026-10-02: "220 dishes Google can read, vs 0" and "One live
restaurant in Orlando, measured head-to-head". Neither may appear; see section 6, item 2.

## 9. Motion

No scroll-triggered animation. The one orchestrated moment is the hero's order story
(2026-10-13, `src/components/hero-order-demo.tsx`): a phone drawn in HTML and CSS with
real text, the demo restaurant's real dishes and prices, and the storefront's and the
kitchen display's own layouts and strings. Never a drawn mockup of a screen that doesn't
exist, and never a screenshot inside it except the dish photo. Its rules, all tested in
`tests/hero-demo.spec.ts`: it plays only while on screen and the tab is visible; it has a
pause/play button; only transform and opacity animate; every box reserves its space from
the first paint (no layout shift); with `prefers-reduced-motion` it shows the finished
state as a still (the confirmation and the ticket); it is `aria-hidden` with one
sentence for screen readers. Its script stays around 2 KB.
Every other section is a server component, and any future animation respects
`prefers-reduced-motion` by rendering the finished state.

Allowed elsewhere: 150ms color transitions on hover and focus, and `<details>` open
state. Not allowed: fade-and-slide-up entrances on sections, hover lifts on cards,
parallax, marquees, typewriter headlines, particle backgrounds, cursor effects.

## 10. Images

- Product screenshots are the priority asset. Real phone screenshots of the live
  restaurant site (menu, dish page, checkout, the Clover ticket) go in `public/shots/`
  as WebP with explicit width and height, inside a 16px-radius frame on `ticket`
  stock. Rendered with `next/image`.
- Do not fake a screenshot.
- No restaurant photos, menu scans, or live-site links until the owner's written OK.
- The demo restaurant's own pictures are the one exception (owner, 2026-10-19): the
  AI-generated Palm&Stone Pizza photos and logo in `public/demo/photos/` and
  `public/demo/logo/` (ASSETS.md), only inside the built visuals (and, since 2026-10-20, the
  menus' demo card and demo row, section 0f), as plain `<img>`
  with width and height set and `alt=""`; the hero phone's eager, the rest lazy.
  Every dish a visual shows has its photo; a dish without one stays out.
- No stock food photos.
- Icons: only the menus' line icons (section 0f) and check marks in checklists. No icon grids.
- Logo: the tile's geometry is locked (rounded-square tile, one-stroke W with the raised
  center peak, tile + 14px gap lockup). Never symmetrize the W. The wordmark is
  "WunTab" in Archivo, weight 750, width 110%, tracking -0.02em (2026-10-20, it replaced
  WUNTAB in Bricolage caps), outlined SVG from `scripts/wordmark.py` into
  `src/lib/wordmark.ts`, never live text. Its capitals span the W in the tile (16px at
  logo size 28), so they sit on the tile's optical centre. Colors: on light surfaces
  navy tile, saffron W, ink wordmark; on navy, saffron tile, navy W, white wordmark.
  Stroke width 6 at or under 24px, 5 at or under 40px, else 4.5. Source:
  `src/components/logo.tsx`, `public/logo.svg`, `scripts/icons.mjs` (favicon.ico
  16/32/48, apple-icon 180). The name is written "WunTab" in all copy; the legal pages
  keep the approved entity wording.

## 11. Copy rules

- Reading level around 8th grade. If a five-year-old wouldn't get the sentence,
  rewrite it. Short words: money, orders, kitchen, Google, menu, phone.
- No technical words on the page: not "server-rendered", "SSR", "structured data",
  "SEO", "crawler", "JavaScript", "merchant of record", "POS injection", "SPA",
  "HTML". Say what it means: "Google can read every dish", "orders print in your
  kitchen", "the money goes to your bank account".
- Say "you" and "your restaurant". Say "we" for Wuntab. Never "our platform".
- Sentence case. No exclamation marks. No em dashes. No "revolutionary",
  "game-changing", "seamless", "unlock", "supercharge", "empower", "leverage".
- Buttons say what happens: "Book a call", not "Get started".
- Every claim is something we can show on a screen. If we can't show it, cut it.
- Competitor names never appear, including in alt text, comments, JSON-LD, and
  metadata. "Sabal" never appears in anything that renders. Claude and ChatGPT may be
  named in the AI-readability line. Clover may be named.
- Mirror any copy change into `COPY.md` so Marawan can review without reading code.

## 11b. Legal pages

`/privacy` and `/terms` exist for the Clover App Market submission. They live in
`src/lib/legal.ts`, where `heading` becomes an H2 and each `body` string becomes a
paragraph. `[[label|/href]]` is the only markup. Until `final: true` each page shows
its H1 and one line, `LEGAL_PLACEHOLDER`, and nothing else; both are force-noindex
and excluded from the sitemap regardless of the site-wide indexing flag.
`tests/legal.spec.ts` holds the whole contract, including 200 on the exact paths and
301 (not 308) on `/privacy-policy` and `/terms-of-service`. No hero, no marketing
copy, no cookie banner on these pages. The old drafts in `legal/` are the dead Sabal
5% packet and are never routed.

**Marawan reversed the earlier "never write legal wording" rule on 2026-09-20** and
asked for both documents drafted in-house. They follow Clover's two templates section
for section (privacy: docs.clover.com/dev/docs/clover-privacy-policy-template; terms:
.../clover-eulaterms-of-service-template). **Every factual claim must trace to the
data inventory compiled 2026-09-15 against the product repo — invent no facts about
what is collected, stored, shared or retained.** Where the inventory's §1 vendor table
conflicts with its §2/§2c detail on card data, §2/§2c win: card brand and last four
digits are stored, card numbers are not. Never write scheduled-erasure language: the
only automatic deletions are the Clover OAuth state row, the 90-day résumé purge, and
the Clover token clear on disconnect. Everything else is "kept while the restaurant
uses Wuntab, deleted by hand within 30 days of a written request, no automated path".

The 5% is always a **service fee**, never a surcharge, and is stated in both
documents. `DATA_CLAUSE` and `SERVICE_FEE_CLAUSE` are shared constants so the two
documents cannot drift; tests assert both carry them verbatim. Bracketed markers
(`[ENTITY NAME]`, `[TO SET]`, `[REVIEW BEFORE TENANT 3]`) are caught by
`unresolvedMarkers()` and a test fails if any survive `final: true`. The privacy
policy names its subprocessors, including DoorDash — `scripts/honesty-check.mjs`
carries a narrow, documented exemption for that one file, because the competitor-name
ban protects marketing copy and a privacy policy has the opposite duty.

**The data inventory itself must never be committed to this repo.** The repo is
public and the inventory maps where sensitive data sits and which protections do not
exist yet.

## 12. Quality floor before a preview goes up

- `npm run honesty && npm run copy-lint && npm run boundary-check && npm run lint`
- `npm run test` (Playwright, port 3002 must be free)
- `node scripts/lighthouse.mjs http://127.0.0.1:3002 <outdir>` at 390 and 1440.
  Targets: 95+ performance mobile, 100 accessibility, 100 best practices, 100 SEO.
- Screenshot every section at 390 and 1440 and look at them before reporting.
  Ask of each one: would a human designer have made this choice for a restaurant
  owner, or is it the default?
- Keyboard: every link and button has a visible focus ring. `<details>` works with
  Enter and Space.
- Static export only. No API routes, no forms, no database, no secrets, no imports
  from the product repo.

## 13. Do / Don't

Do
- One idea per section, one action on the site.
- White page, navy ink, saffron button, ticket-stock bands behind proof and pricing.
- Big honest headline that a person would say out loud.
- Real screenshots in frames as soon as they exist.
- Numbered steps only where the content is a sequence.
- Leave white space. If a section feels empty, the copy is doing its job.
- Every input has a type rule (digits, length, range) enforced while typing and again on the server. Never type="number". (Owner, 2026-11-18.) The rules live in `src/lib/input-rules.ts`; a box takes one through `RuleInput`/`RuleTextarea` (`src/components/rule-input.tsx`), and `tests/inputs.spec.ts` fails on any `<input>` or `<textarea>` with neither a maxLength nor a rule.

Don't
- Cream page, terracotta or brick accents, gradients, tinted blacks.
- Grids of identical rounded cards with the same border and shadow.
- All-caps eyebrow labels, middle-dot meta strings, arrows appended to links.
- Stat hero with a small label under a big number.
- Fade-up on every section, hover lift on every card.
- Stock photos, icon grids, illustrations of people, emoji.
- Testimonials, logos, "trusted by", star ratings, countdowns, popups.
- Jargon. Competitor names. "Sabal". "Commission-free". Invented numbers.
- Monthly prices other than $99 and $199, a "coming soon" price slot, "most popular", or "no fees" (the diner pays 5%).
- An input with no type rule, or `type="number"` (it lets "e", "-" and "." through).
