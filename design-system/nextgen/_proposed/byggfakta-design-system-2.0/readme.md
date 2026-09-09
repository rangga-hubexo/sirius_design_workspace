# Byggfakta Design System

The design system behind **Byggfakta**, the B2B construction-project-intelligence and tendering platform built by **Hubexo**. Everything here is recreated from the company's own source — no invented values, no borrowed conventions.

> **This project is the source of truth.** Tokens, components, and rules are decided
> here. The monorepo is a *downstream consumer*, not a competing authority. See
> [One source of truth](#one-source-of-truth).

---

## Sources

Where the values originally came from — provenance, not live authorities. Everything was read from one attached codebase; nothing was inferred from screenshots, memory, or a published component library.

| Source | Path | What it gave us |
| --- | --- | --- |
| **`nextgen-monorepo`** (private, `git@github.com:olmero/nextgen-monorepo.git`) | attached read-only via the local-folder mount | everything below |
| Design foundations doc | `docs/design/design.md` | the token values, spacing philosophy, motion, iconography rules, hover/focus/press specs, doc-vs-code divergences. Written in the [DESIGN.md format](https://github.com/google-labs-code/design.md) |
| Shipped CSS | `packages/ui/src/styles/globals.css` | the CSS custom properties every app consumes |
| Webfonts | `packages/ui/src/styles/fonts/HubexoProductFont-{Regular,Medium}.woff2` | copied verbatim into `assets/fonts/` |
| Component library | `packages/ui/src/components/**` (\~50 families) | the component inventory and every class string reproduced here |
| Product app | `apps/project-information-client/**` | the UI-kit screens, real copy, real nav structure |
| Copy | `apps/project-information-client/public/locales/{en,en-GB,sv,da,nb,fi}/*.json` | the tone-of-voice evidence in Content fundamentals |
| Logos | `apps/project-information-client/src/components/sidenav/byggfakta-{logo,mark}.svg` | copied verbatim into `assets/` |

**Referenced but NOT accessible from here** — recorded so a reader who does have access can go look:

- **The Nomenclature Guide** — the company's copy/labels standard. Not in the repo yet. Content fundamentals below is therefore observed from shipped strings, not quoted from a style guide.

### One source of truth

This project decides. The previous arrangement split authority three ways — one source
for token *values*, `packages/ui` for *what ships*, `docs/design/design.md` for
*rules* — so three places could disagree, and the resolution was to publish **both**
values and label the divergence. That guaranteed permanent drift, so it is retired.

| Source | Role now |
| --- | --- |
| **This project** | **Authoritative.** Tokens, component inventory, states, motion, rules. |
| `packages/ui` + `globals.css` | Downstream consumer. Where it disagrees, that is drift to migrate, not a second opinion. |
| `docs/design/design.md` | Historical input. Its rules move here and the repo copy becomes a pointer. **Deferred — later stage.** |

Conflicts are tracked as decisions in **`divergences.md`**, never as published
alternatives. A disagreement is a decision waiting to be made; the answer replaces
the loser rather than sitting beside it. Nothing new gets added to that file.

---

## Company & product context

**Hubexo** is the parent company. **Byggfakta** is the product brand — a B2B SaaS platform for construction project intelligence and tendering. It consolidates four previously separate products — Byggfakta SMART, Glenigan, BCI Central and Expertunity — into one platform for discovering projects, tracking leads, and running tenders across the Nordics and the UK.

The typeface tells the same story: designers call it **KH Teka**; the product ships it as **`Hubexo Product Font`** — the same typeface, licensed under the Hubexo name.

**Who uses it**

- **Primary — sales & business development** at construction suppliers, contractors and consultancies. Goal: find and act on relevant project leads before competitors do.
- **Secondary — procurement & tender managers** at developers and main contractors. Goal: find qualified suppliers, run tender processes, reduce procurement risk.

**Surfaces in the codebase**

| Surface | Repo location | Status here |
| --- | --- | --- |
| **Byggfakta Commercial Platform** (the web app) | `apps/project-information-client` | recreated in `HomeScreen.dc.html` |
| Shared component library | `packages/ui` | recreated in `components/` |
| GraphQL BFF + services | `apps/gateway`, `apps/project-information`, `apps/procurements`, `apps/supplier-repository` | back end, no UI |
| Storybook | `apps/storybook` | not published, not recreated |

There is **one product surface with a UI**. No marketing site, docs site, mobile app or slide template exists in the attached source, so none is recreated here.

**Markets & languages.** Six locales ship: `en`, `en-GB`, `sv`, `nb`, `da`, `fi`. Copy is authored in English and translated; the Swedish strings are the only ones that are sometimes source-language (the cookie/privacy policy is Swedish-only). Currency defaults to SEK; budgets are written in millions (`M`, `M+`).

---

## Content fundamentals

*No Nomenclature Guide exists yet. Everything below is observed from the \~850 shipped strings in `public/locales/en/*.json` and from component copy.*

**Voice: neutral, professional, declarative.** The product is a work tool for people who are trying to win business. It does not cheerlead, joke, or apologise at length. It states what happened and what you can do.

**Casing — sentence case, everywhere.** Title Case only for proper nouns. No ALL CAPS anywhere, including buttons, tabs, table headers and eyebrow labels.

> "Create folder" · "Save filter" · "Mark all as read" · "Manage settings" · "Sales status" · "Start date" · "New projects"

**Person — second person for the user, never first person for the product.** The product does not say "I" and rarely says "we" (the two exceptions are cookie/legal copy, where "we" is the legal entity: *"We use cookies"*).

> "You are up to date." · "You don't have permission to change project status in this folder." · "You will no longer have access to this folder." · "You'll see things like comments, mentions, and updates here."

**Verbs, not nouns, on actions.** Buttons are imperative and short: `Create` · `Cancel` · `Delete` · `Apply` · `Reset` · `Send` · `Leave` · `Log out`. Where a button needs an object it takes exactly one: `Create folder`, `Save filter`, `Delete filter`, `Go to home`.

**Errors state the fact, then the remedy — no blame, no exclamation marks.**

> "Could not save your comment. Please try again." · "Couldn't load notifications" / "Check your connection and try again." · "Could not load map" · "Unable to submit feedback"

Note the pattern: **"Could not …" for a failed action**, **"Error …ing X" for a background failure** (`Error creating folder`, `Error adding collaborator`). One string breaks the register and is worth flagging — `"Ops, something went wrong"` (`errorTitle`) is a typo for "Oops" *and* is chattier than everything around it.

**Empty states are two lines: a flat statement, then what will fill it.** Never a joke, never an exhortation.

> "Nothing here yet" / "Updates will appear here as you start using the platform." "No notifications yet" / "You'll see things like comments, mentions, and updates here." "No projects found" / "Adjust your search to find what you're looking for."

The one place the voice warms up is the sales pipeline, where a single encouraging clause is allowed: *"Discover projects and work actively with them from Prospect to Won. Good luck!"* and the heading *"No victories so far"*. Treat that as the ceiling of warmth, not the baseline.

**Greetings are time-aware and personal, on the home page only.** `Good morning` / `Good afternoon` / `Good evening` / `Good night`, rendered at 72px with the greeting in muted grey and the user's first name in full ink:

> **Good morning,** Anna

**Counts are always parenthetical and pluralised properly.** `Folders (12)`, `All Projects (1 284)`, `3 collaborators`, `1 project`. Never "12 Folders".

**Placeholders are examples, not instructions.** `Sustainable buildings, Stockholm` · `e.g. Stockholm (modified)…` · `Write your message here`.

**Vocabulary — the words the product uses, and the ones it doesn't.** The nouns drifted during the merge; the current mapping is worth respecting because the keys still say the old word:

| Say | Not | Note |
| --- | --- | --- |
| Folder | Board | the i18n keys are still `board*`; the strings all say "folder" |
| Project | Opportunity | same story — `opportunity*` keys, "Project" strings |
| Tender | Procurement | user-facing is "Tender"; "Procurement" survives in service names |
| Search | Discover | the nav item `discover` renders as "Search" |
| My projects | Following | key `following` |

Sales pipeline states are fixed and capitalised as proper nouns *inside a sentence*: **Prospect → Active → Won / Closed**, plus **Awarded** and **Declined** for tenders.

**No emoji. Anywhere.** Not in copy, not in empty states, not in notifications. The only non-alphanumeric glyphs sanctioned are `×` for close and the breadcrumb arrow.

**Ellipses mark in-progress states** and use three dots, not `…`: `Creating...`, `Deleting...`, `Leaving...`, `Loading...`.

**Bold (via `<strong>`) is used inside notification sentences to carry the entity name**, never for emphasis:

> **Nordic Tower Phase 2** had its **start date** changed **Skanska** has invited you to submit a bid for **Facade package**

---

## Visual foundations

**The one-line version:** warm neutrals + forest green, one typeface, flat white surfaces on warm paper, 1px borders instead of shadow, pill buttons, quiet motion.

### Color

Two layers, strictly. **Raw palette** (`--brand-*`) is never bound to a component. **Semantic tokens** (`--primary`, `--muted-foreground`, …, the `base/*` layer) are the only layer you touch. See `tokens/colors.css`.

- **Earth** is the neutral ramp and it is *warm* — `#f7f7f2` paper, `#d9d9d5` borders, `#60615f` muted text. Not a cool grey anywhere in the system. The app shell is `earth-01`; components are pure white on top of it.
- **Green** is one ramp of six, `green-01` (#70e77f) -> `green-06` (#0b240e); **red** mirrors it step for step at the same lightness rhythm. Mint is deliberately outside both ramps.
- **Green** is the brand, and the primary is nearly black: `--primary` is `#0b240e`, a forest green so dark it reads as ink until you put it next to true black. Its foreground is mint `#d8f2d7`. The bright green `#70e77f` is an *accent* (active tab), not a fill.
- **Mint `#d8f2d7`** does triple duty: text on dark green, the "selected" fill, and the hover state of the primary button.
- **Status colors** are `destructive #ff595e`, `success #5abc66`, `warning #f4af69`, `info #465ceb` — each with a dark same-hue foreground (`#4c0f21`, `#0f3b25`, `#492512`) except `info`, which takes white on purpose (\~5:1).
- **Light mode only.** A `dark` variant is declared in code but no `.dark {}` block exists. Do not design dark screens.
- **The Tailwind palette is deleted.** `globals.css` sets `--color-red-*` … `--color-slate-*` to `initial`. There is no `bg-slate-500` in this product. It is the strongest anti-drift device in the system — respect it.
- **Drift tell:** anything showing Inter, `slate/*`, shadcn purple (`#7e22ce` / `#9747FF`), Geist or DM Sans is the un-branded "Old default" theme leaking through. It is not part of this system.

### Type

**One typeface, every role: KH Teka / `Hubexo Product Font`.** Regular (400) and Medium (500) are the only weights that exist — there is no Bold file, so a heavier weight cannot be honoured. Medium is the workhorse: every heading, every button, every nav item, every form label. `letter-spacing` is `0` on all 29 published styles.

Ramp: 12 / 14 / 16 / 18 / 20 / 24 / 30 / 60 / 72 / 96 px. Headings use unitless line-heights (1.1, or 1.15 below 16px); body and caption use pixel line-heights (24px / 20px / 16px); buttons and links use `auto`. That mix is intentional.

The display sizes (60–96px) appear exactly twice: the home greeting (72px, **Regular** — the one heading that isn't Medium) and the big number in a statistic card (60px). Don't reach for them elsewhere.

### Spacing

The scale is a **relationship model**, not a rhythm: *how related are these two things?*

4px "I will die for you" · 8px "Best Friends" · 16px "Friends" · 24px "Casual Friends" · 32–48px "Acquaintances" · 80px "Distant Acquaintances" · 128px "Who are you?"

Decision rule: move-together-as-one-unit → 8px; related-but-separate → 16–24px; independent sections → 32px+. Avoid odd half-steps (12/20/28px) and the 2/6/10px half-tokens. Sidebar is 256px; cards pad 16–24px internally.

### Backgrounds & imagery

**There are none.** No gradients, no hero images, no textures, no repeating patterns, no illustrations. Hierarchy comes from flat colour and 1px borders alone. The only non-solid fills in the entire product are functional, never decorative: the 32px `background → transparent` protection gradient under the sticky top bar, so content dissolves rather than clips as it scrolls under, and `Table`'s 48px scroll-edge fades, which say "there is more" while a table scrolls horizontally (divergence #16). If a design needs an image, it is real content (a company logo crop, a map tile), never decoration.

Imagery, where it exists, is **real and unfiltered** — Google Maps tiles and customer-supplied company logos. No warm/cool grade, no grain, no duotone.

### Surfaces, borders, corners

- **Cards:** white (`--card`) on the warm shell, `1px solid #d9d9d5`, `rounded-xl` (14px), 24px padding (16px in dense variants), **no shadow**. The card was originally specced at a 16px outer radius but no 16px step exists in the scale — use 14px.
- **Radii:** 6 / 8 / 10 / 14 / 9999, all derived from one `--radius: 10px`. Badges are `rounded-md` (8px) — badges are **not** pills. Buttons and Pills always are. Two larger radii appear at container level in the app and are worth knowing: the filter bar and the AI composer panel use 24px (`rounded-3xl`), and the composer's inner card 16px (`rounded-2xl`). Checkbox is `4px`.
- **Borders:** exactly one weight, 1px, `#d9d9d5`. Sidebar dividers run at `opacity: 0.5`.
- **Shadows:** almost absent. The doc specifies two — card `0 1px 2px rgba(17,17,17,.04), 0 8px 24px rgba(17,17,17,.05)` and popover `0 12px 40px rgba(17,17,17,.16)`. **No inner shadows, ever.** Code currently ships the stock shadcn ramp instead; both are published in `tokens/elevation.css`.
- **Transparency & blur:** effectively unused. There is no backdrop-filter anywhere. The only alpha in the product is the search overlay scrim (`black/40`), the inactive-tab hover (`#d9d9d5` at 50%), the focus ring (`#babbb7` at 50%), and table-row hover (`muted/50`). **There is no scrim token** — `--scrim` does not exist. If you need one, ask; do not invent it.

### Motion

**Quiet, but complete.** Motion here is a contract, not a garnish: every component
reads the same tokens, and the rules below are what "quiet" actually means in code.

#### The tokens — never hardcode a duration

| Token | Value | Used for |
| --- | --- | --- |
| `--duration-color` | 120ms | colour, background, border — hover and focus states |
| `--duration-press` | 80ms | press-down. Snaps. |
| `--duration-release` | 150ms | press-release. Settles. |
| `--duration-enter` | 200ms | overlays, popovers, toasts appearing |
| `--duration-exit` | 150ms | the same, leaving — **always faster than enter** |
| `--duration-slide` | 180ms | drawers and sheets |
| `--duration-fast` | 150ms | general-purpose (switch thumb, small transforms) |
| `--spin-duration` | 800ms | the one spinner speed in the system |
| `--duration-spring` | 220ms | the single sanctioned spring |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | everything |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Toggle indicator only |
| `--press-scale` | 0.97 | button press |

A raw `200ms` or a bare `ease` in a component is a bug. So is `transition: all`.

#### The seven rules

1. **Transform and opacity only.** Never animate `width`, `height`, `top`, `left`,
   `margin` or `padding` — they relayout every frame. Progress bars use
   `scaleX` + `transform-origin:left`; sliding indicators use `translateX`, and
   resize with `scaleX` off a fixed base width (`useSlidingIndicator` in
   `components/shared/motion.js` returns both forms).
   Two sanctioned exceptions, both narrow:
   - the `grid-template-rows: 0fr → 1fr` height animation in `Accordion` and
     `Collapsible`, which has no transform equivalent — and is the first thing
     dropped under reduced motion;
   - `width` on a **pill-shaped** sliding marker (`Toggle`, and `Tabs`'
     `rounded` variant). `scaleX` stretches a `--radius-full` cap into an
     ellipse, which is visible mid-flight. The marker is absolutely positioned,
     so it relayouts only itself. Markers without a radius — `Tabs`'
     `underlined` variant — must use `scaleX`.

   Do not add `will-change` to a marker. It lives for the life of the page, so
   the hint pins a compositor layer permanently; a `transform` transition is
   promoted for its duration without it.
2. **Enter and exit are asymmetric.** Things arrive over `--duration-enter` and
   leave over `--duration-exit`. Anything that animates in **must** animate out:
   a 200ms slide followed by an instant disappear is the most visible defect there is.
   `usePresence()` in `components/shared/motion.js` keeps an element mounted long
   enough to do it.
3. **Overlays scale from their trigger.** Popovers, dropdowns, tooltips, hover cards,
   context menus and selects animate `opacity 0 → 1` with `scale(.96) → 1` and a
   `transform-origin` pointing at the thing that opened them — top-left for
   left-aligned, top-right for right-aligned, bottom-center for a tooltip above.
   Never `scale(0)`: nothing appears from nothing. **Modals are the exception** —
   they are not anchored to anything, so they stay centred.
4. **Interruptible motion uses transitions, not keyframes.** Anything that can be
   re-triggered mid-flight — toasts, toggles, switches — must retarget from its
   current position. Toasts use `@starting-style` + a transition for exactly this.
   Keyframes are for one-shot entrances and exits only.
5. **One spinner.** `@keyframes hbx-spin` lives in `components/shared/motion.js` and
   nowhere else. A second local definition of the same keyframe name silently
   overrides the first depending on injection order — this already happened once.
6. **Reduced motion is gentler, not absent.** Under
   `@media (prefers-reduced-motion: reduce)` we drop movement and keep opacity and
   colour: overlays still fade, the button no longer scales on press, the segmented
   bar's stripe stops, the accordion snaps. Shared keyframes are redefined
   fade-only inside the media query rather than switched off.
7. **Hover motion is gated.** Any `:hover` that moves or dims something sits inside
   `@media (hover: hover) and (pointer: fine)`, or a tap latches it on touch.
8. **Acknowledge on pointer-down, commit on release.** Anything pressable shows
   its `:active` state at `transition-duration: 0ms` — the press is the one moment
   where a 120ms colour fade reads as lag. `:active` on a real `<button>` gives
   this for free, including cancel-by-dragging-away. Buttons take
   `--press-scale`; markers-in-a-track (`Tabs`, `Toggle`) acknowledge with a
   colour step instead, because scaling inside a 4px track jitters.
9. **An instant-move escape hatch never cuts a move in flight.** `transition:none`
   mid-slide teleports the element, which is a worse defect than the animation it
   was suppressing. `useSlidingIndicator` ignores a keyboard instant-move request
   while a pointer-initiated move is still running; the transition retargets from
   its current position instead.

#### Still forbidden

No parallax, no scroll-triggered animation, no overshoot on anything that appears
frequently, no motion on a keyboard-initiated action. Decorative motion needs a
reason to exist: the only one in the system is `SegmentedBar`'s in-progress stripe,
which encodes state.

**The one spring.** `Toggle`'s sliding indicator uses `--ease-spring` at
`--duration-spring` (220ms — see the token comment: past ~250ms the overshoot on a
repeatedly-clicked control reads as lag, not bounce) — a mild overshoot,
deliberately the only springy thing in the product. `Tabs`'s marker shares the
same measured-indicator implementation but uses `--ease-out` at
`--duration-fast`; the spring does not generalise. The shipped `packages/ui` version implements it as a Framer Motion spring
(`stiffness: 400, damping: 30`); that is the same intent expressed differently, and
the CSS version here is authoritative.

### Interactive states

- **Hover — the system inverts rather than darkens.** The `default` button swaps to mint bg + dark-green text; `destructive` swaps to dark-red bg + coral text. Neutral surfaces just step to `#f7f7f2`: secondary, ghost, select buttons, cards, table rows, notification rows. Inactive tabs go to `#d9d9d5` at 50%. Text links shift ink → dark green. **No scale, no lift, no glow on hover.** (The doc originally specified a universal `rgba(0,0,0,.06)` overlay instead; code committed to per-surface tokens and won in practice.)
- **Focus:** `box-shadow: 0 0 0 3px rgba(186,187,183,.5)` — a box-shadow, never an outline, 3px, zero offset. Destructive elements ring at `destructive/20`.
- **Press:** `transform: scale(0.97)` and the shadow drops. Disabled and loading buttons explicitly opt out of it.
- **Disabled:** colour swap to `--disabled` `#d9d9d5` with `--disabled-foreground` `#60615f` text, `cursor: not-allowed`. Tooltip only when the reason isn't obvious.
- **Selected** is its own state, distinct from active: mint `#d8f2d7` fill, no border.

### Layout rules

The shell is a 256px collapsible sidebar (collapses to an 80px icon rail) plus a content column capped at `max-width: 2160px` with responsive padding (16 / 32 / 40px). Below 768px the rail leaves the flow and becomes an overlay drawer behind a hamburger. The top bar is `position: sticky` and hides on scroll-down / returns on scroll-up, unless focus is inside it. Cookie consent is a bottom-fixed bar. Nothing else is fixed.

---

## Iconography

**Lucide, verbatim, and nothing else.** `lucide-react` is the only icon dependency in the entire codebase — there is no icon font, no SVG sprite, no PNG icon set, and no custom-drawn glyphs. Stroke 1.5–2, flat two-colour, never gradient. Sizes are 16px (inline, in buttons, in captions), 20px (avatar chips), 24px (feature/section icons) and occasionally 12–15px inside dense card meta rows.

Because it is a pure CDN-available set, this design system **links Lucide from CDN** (`https://unpkg.com/lucide@latest`) rather than copying SVGs. That is not a substitution — it is the same library the product ships. Usage:

```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
<i data-lucide="folder-dot"></i>
<script>lucide.createIcons();</script>
```

**Icon placement in buttons is a hard rule:**

| Position | Role | Rule |
| --- | --- | --- |
| Icon-left | **Decorative** | supports the label — any icon permitted |
| Icon-right | **Navigational** | chevrons, arrows and `ExternalLink` **only** |

Any non-navigational icon to the right of a label is a violation.

**Entity avatars are 48×48 rounded squares** — a Lucide icon on `muted` for a neutral entity, a logo crop on `active` (mint) for a brand one. Project cards use exactly this, with a category-specific Lucide glyph:

`sprout` agriculture · `cable-car` cableway · `briefcase-business` commercial · `graduation-cap` education · `plug-zap` energy/utilities · `hospital` health · `factory` industrial · `train-track` infrastructure · `arrow-right-left` other · `hotel` residential · `store` retail · `ferris-wheel` sport & leisure · `shovel` (fallback, uncategorised)

**Emoji: never.** Unicode glyphs are sanctioned for exactly two things — `×` (close) and the breadcrumb separator.

**Logos.** Two files, copied verbatim from `apps/project-information-client/src/components/sidenav/`:

- `assets/byggfakta-logo.svg` — the full lockup: the trefoil mark (three overlapping dark-green circles) plus the "Byggfakta" wordmark. Rendered at `height: 24px` in the expanded sidebar.
- `assets/byggfakta-mark.svg` — the trefoil mark alone, 24×24, used when the sidebar collapses.
- `assets/Byggfakta.png` — a raster copy of the lockup from the app's `public/images/`.

There is no Hubexo (parent-company) mark in the source, so none is shown. No logo was drawn, reconstructed or approximated.

---

## Resolved divergences

Inherited from the old three-authority setup. **`divergences.md` is the live decision
log** — full reasoning and the exact edit per row. Summary:

| # | The disagreement | Decision |
| --- | --- | --- |
| 1 | universal `rgba(0,0,0,.06)` hover overlay vs. 5 hover tokens | **Code.** The `default`/`destructive` inversion to mint is the product's signature interaction; a flat overlay erases it. |
| 2 | two brand shadows vs. stock shadcn `--shadow-*` ramp | **Doc.** Hierarchy comes from flat color and 1px borders. Stock names aliased to the brand pair, then deleted. |
| 3 | `120ms` + `cubic-bezier(0.22,1,0.36,1)` vs. `duration-150 ease-out` | **Doc.** 150ms was an unchosen Tailwind default. |
| 4 | card outer radius 16px vs. 14px scale max | Recommend **code** (14px) — ⏳ awaiting confirmation. |
| 5 | badges are pills vs. `rounded-md` 8px | **Code.** `Badge` is 8px and static; `Pill` is full-radius and interactive. Two components, two shapes. |
| 6 | an `Outline` button variant vs. code `select` | **Code.** `Outline` would duplicate `secondary`; `select` carries real `data-selected` semantics. |
| 8 | `base/pin` + `success-foreground` specified but never shipped | **Split, both resolved.** `--success-foreground` ships (real consumer). `--pin` is repointed to the values the map actually draws — `--pin` = `--primary`, plus a new `--pin-fill` = mint; Figma's green-05 retired. |
| 9 | categorical chart palette | **Resolved in source.** `charts.css` publishes four 6-step hue ramps; take one step per hue. |
| 11 | one `base/success` vs. three drifting greens | **Resolved in source.** Both names resolve to `--brand-green-02`; `--base-success` is a compile alias only. |

Two rows (#4, #8) need a product answer before they can be applied — see
`divergences.md`.

**Still genuinely undecided,** each needing an owner: a scrim/backdrop token
(missing), tab-variant consolidation (three variants in the wild), the empty-state
standard, breakpoints, and form-layout conventions.

---

## Index

**Root**

- `styles.css` — the entry point. `@import` lines only. Link **this** file.
- `readme.md` — this document.
- `thumbnail.html` — the project tile.

**`tokens/`** — every value, as CSS custom properties on `:root`.

| File | Holds |
| --- | --- |
| `typography.css` | `@font-face` (2 weights), family, size ramp, line-heights, the 29 published styles as `--type-*` shorthands |
| `colors.css` | `--brand-*` raw palette, then the full semantic `base/*` layer |
| `charts.css` | four sequential ramps — green, blue, orange, red — `--chart-<hue>-1…6`, each aliasing the brand ramp 01→06 |
| `spacing.css` | the friendship-tier scale + layout constants |
| `shapes.css` | radii and the single border weight |
| `elevation.css` | brand + stock shadows, focus rings, motion, press |
| `base.css` | body/link/selection resets |

**`assets/`** — `byggfakta-logo.svg`, `byggfakta-mark.svg`, `Byggfakta.png`, `fonts/HubexoProductFont-{Regular,Medium}.woff2`.

**`guidelines/`** — foundation specimen cards (Type, Colors, Spacing, Brand groups).

**`components/`** — the reusable primitives, one directory per concern, each with a `@dsCard` HTML showing its states.

**Screen design files** (project root, alongside `Canvas.dc.html`) — full screens built by composing the components below, kept as reference for how the system assembles: `HomeScreen.dc.html` (sidebar nav, AI search, notifications, project map, saved work), `SmartTactics.dc.html` (market-development analytics dashboard) and `ProjectInformation.dc.html` (project details — Overview tab, recreated from `Project Information.fig` → `/Project-details-page/Overview`; ten business components are still built inline in it — see `project-information-gaps.md`). All load the system via the root `ds-base.js`. These are **not** templates — nothing is published as a starting point for consuming projects.

### Component inventory & coverage

Organized by the actual `components/` directory groups in this project (not by the source's `packages/ui` grouping, which differs in a few places — see each component's real path via `check_design_system` if you need it).

| Group | Components |
| --- | --- |
| `charts/` | AreaChart, BarChart, LineChart, PieChart, RadarChart, RadialChart |
| `core/` | Button, Badge, Pill, NumberBadge |
| `content/` | Heading, Body, Caption, Avatar (+Group/Image/Fallback), CopyButton, ExpandableText, ImageGallery (+Item), SegmentedBar, Timeline, RichText, MetricRow, EntityList (+Row), TendererTableRow, ContactWithRole, ContactSection, TenderStateBadge, StatisticCard (+Header/Body/BodyContent), ProjectCard (+Skeleton/ListSkeleton), CompanyCard (+Skeleton/ListSkeleton; exports TextGroup, LabelGroup, BadgeGroup), InviteCard (+Skeleton), ProcurementItemCard, OpportunityCard (+ListHeader), ComboCard |
| `forms/` | Input, Textarea, Label, Field, Checkbox, RadioGroup, Switch, Select, SelectButton, Slider, Toggle, ToggleGroup, InputOtp, Calendar, DatePicker, Combobox, RuneAI |
| `layout/` | Card (+Header/Title/Description/Content/Footer/Action), Separator, Tabs, Accordion, Table (+Header/Body/Footer/Row/Head/Cell/EntityCell/Caption), Sidebar, Pagination, Collapsible, AspectRatio, ScrollArea, Resizable, Carousel |
| `navigation/` | Breadcrumb, Menubar, NavigationMenu, PageHeader (+Fields/Field), UtilityBar (+Search/SearchSection/CompanySearchCard/ProcurementItemSearchCard/ProjectSearchCard), SectionHeader |
| `feedback/` | Alert, Toaster + Toast, Progress, Skeleton, Spinner, ContentEmptyState, ContentErrorState, CookieConsent |
| `overlays/` | Dialog, AlertDialog, Drawer, Sheet, Popover, HoverCard, DropdownMenu, ContextMenu, Command, Tooltip, Lightbox |

`SelectButton` is this system's build of the "Button-Select" family — same component, named after the existing `packages/ui` source it was originally ported from.

**The card family** is ported 1:1 from `apps/frontend/src/components/cards/*` — data shapes, derived strings ("Not set", "Address not set", "Tender for {project}"), breakpoints and hover choreography included; the only additions are `href` / `onSave` / `onShowAll` props standing in for the router link, the save dropdowns and the contacts dialog, which are app logic. Code names are the source's even where the vocabulary is retired (`OpportunityCard` is the project row in Search, `ProcurementItemCard` the tender card); their card labels use the current words. Company logos render in a placeholder `Avatar` with an empty fallback — never an icon. Company saves are Plus → Check; project saves are the bookmark `SelectButton`.

**Not built yet** — business components with no `packages/ui` counterpart to cross-check against; each needs product judgment (copy, data shape, real usage) rather than a mechanical port, so they're tracked separately from the generic-primitive gaps above:

- **Reminder** — identified but not yet scoped.

The project-information page adds more, each with a proposed home and a
sequencing wave: `DetailField` + `DetailGrid`,
`StageTimeline`, `ResearcherCard`, `AiInsightCard`, `CandidateGroup` and `MapPin`.
Full table and open questions: `project-information-gaps.md`.

**Promoted from Hubexo Rise.** Seven components were built while assembling the company page
there — `ProjectCard`, `CompanyCard`, `ContactRow`, `StatCard`, `MetricRow`, `EntityList` and
`SectionHeader`. Four of them approximated codebase components under other names and have since
been replaced by 1:1 ports with the source's names: `ContactRow` → `ContactWithRole` (+
`ContactSection`), `StatCard` → `StatisticCard`, and `ProjectCard` / `CompanyCard` rebuilt on the
source's data shapes and variants. `MetricRow`, `EntityList` and `SectionHeader` remain the
system's own. Notes carried over:

- `EntityList` must stay one component. Its divider logic is `:has(+ .row:hover)`, which
  needs real siblings; a per-row mount silently loses it.
- `Avatar.Image` hard-codes `object-fit:cover`, as the source does; a wordmark logo in a
  `CompanyCard` tile crops the way it crops in the product. See `divergences.md`.

**Built since:** `PageHeader` (the `Header` row the readme flagged — the details-page identity
block: category tile, title over location, mint bookmark, four labeled facts), extracted from the
project-information screen, and `UtilityBar`, ported 1:1 from `apps/frontend/src/components/topnav`
(`Topnav` + `UtilityBar` + `SearchBar`): the sticky hide-on-scroll header with the 32px protection
gradient, the mobile rail trigger, and the universal search — a 44px pill Input whose results panel
(companies, tenders, projects) opens from three characters over the black/40 backdrop. The
breadcrumb is not part of the bar; the page renders it underneath (divergence #17).

**Charts.** `components/charts/AreaChart`, `components/charts/BarChart`, `components/charts/LineChart`, `components/charts/PieChart`, `components/charts/RadarChart`, `components/charts/RadialChart` — single/multi-series, grouped, stacked, donut/pie, radar and radial-gauge charts, built as plain SVG (this system ships no chart runtime — no recharts, no amCharts) but matching the shadcn/Recharts chart patterns the product's own `packages/ui/src/components/shadcn/chart.tsx` wraps. Consumes the sequential ramps in `tokens/charts.css`.

**Not recreated, and won't be** — each is a thin wrapper over a third-party runtime this system can't ship:

- **InteractiveMap / StaticMap** — Google Maps JS API + `@vis.gl/react-google-maps`.
- **RichTextEditor** — a Tiptap editor with mentions.

Menubar, ContextMenu, NavigationMenu, Combobox and DatePicker have no `packages/ui` counterpart to cross-check against — they follow the generic shadcn shape, built from this system's own tokens and (where one exists) composed directly from sibling components: `Combobox` = `Popover` + `Command` + `Button`; `DatePicker` = `Popover` + `Button` + a fresh month grid. `Menubar` and `ContextMenu` reuse `DropdownMenu`'s item/checkbox/radio/sub visual language exactly — its `.Sub`/`.SubTrigger`/`.SubContent` flyout-submenu parts were the one real gap in that family and now exist on all three.

**Intentional additions:** none beyond the table above. Every built component has a counterpart in `packages/ui/src/index.ts`, except the five generic-shadcn primitives just named. One implementation difference: `Toast` here is a plain object (`Toast.success(...)`, `Toast.error(...)`, etc.) backed by a small module-level queue, replacing the source's `sonner` dependency — mount one `<Toaster />` and call `Toast.*` from anywhere.

### Scope

This system is **not** a 1:1 port of the generic shadcn/ui library it was branded from.
Two exclusions account for nearly all of the difference, deliberately:

- **Per-state and per-variant sub-symbols are not separate components.** One component
  (e.g. `DropdownMenu.Item`) covers `Default`, `Hover`, `Disabled`, `Open=true` and the
  rest through props and CSS. Building each state as its own file would be duplication,
  not coverage. Anything named with a `_` or `.` prefix upstream is a private building
  block of a component that already exists here.
- **Marketing demos and icon sets are out of scope.** The upstream library's
  `Blocks-Official` pages (Login-01…05, Sidebar-01…15, Dashboard-1…7, Calendar, Music,
  Tasks, Authentication), a \~463-symbol Crypto Icon set and a 35-symbol Cursor set are
  shadcn.com's own demo material, not Byggfakta product patterns.

Every generic primitive is built. The remaining real gaps are the business components
under "Not built yet" above, plus `InteractiveMap`, `StaticMap` and `RichTextEditor`,
which are permanently out of scope as third-party runtime wrappers.

**Tokens.** 191 registered here. Upstream ships five variable collections; only some
were ever meant to be bound:

| Collection | Modes | Bound here? |
| --- | --- | --- |
| `5. Brand` | one | Yes — raw palette, 26 vars |
| `3. Mode` | Light / Dark | **Light only** — Dark is retired as unmaintained |
| `2. Theme` | **Branded** / Old default | Aliased through, never bound directly — "Old default" is legacy shadcn grey/purple, i.e. drift |
| `4. Custom` | Desktop / Mobile | Not yet documented |
| `Tailwind` | — | **No** — 456 vars, and `globals.css` deletes the palette outright |

All 35 brand primitives, 47 semantic `base/*` tokens, 4 code-only tokens
(`primary-hover` etc.) and 24 chart-ramp aliases — 110 color tokens — are present in
`tokens/colors.css` / `tokens/charts.css`, spot-checked hex-for-hex (info `#465CEB`,
warning `#F4AF69`, destructive `#FF595E` and others match exactly). One naming
difference: `selected` ships here as `--select` (commented at its definition).
Typography (29 styles), radii and the spacing "friendship tier" scale come from the
same source. The `Tailwind` collection plus per-mode double-counting account for the
entire remaining difference; importing them would contradict this system's own
"Tailwind palette is deleted" rule and double the token surface with values no
component binds.
