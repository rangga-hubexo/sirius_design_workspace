# nextgen — reconciling the design team's document with the code

**Question this answers:** the design team handed over *Byggfakta Design System 2.0*; the code ships
`packages/ui`. Do we have to reconcile them so the product speaks **one language**, and what does a human
have to decide?

**Short answer:** the *naming* problem is already solved mechanically — see "Nothing to decide" below.
What genuinely needs a human is a short list of **value and behaviour** decisions, because each one either
changes what renders or costs front-end work. Nobody but the owners can make those calls, and an agent
must never make them silently: until a row here is signed, `DESIGN.md` describes both sides and the island
records a `deviations[]` entry.

**Status of each row:** `[ ]` open · `[x]` decided (write the date and the decision in the row).

---

## Nothing to decide — already one language

These look like divergences and are not. No signature needed; they are recorded so nobody re-opens them.

| # | Apparent conflict | Why it is not one |
| --- | --- | --- |
| N-1 | The document says `--primary`, the design repo cites `--color-primary` | **Both ship, from the same file.** `globals.css` declares `--primary` on `:root` and then `@theme inline` exports `--color-primary: var(--primary)`. They are two layers of one value, not two values. `AGENTS.md`'s `css_var` contract picks the exported layer, so a handoff cites `--color-primary` and the front end resolves it. That *is* the single language. |
| N-2 | 48 of 50 shared semantic colours | Byte-identical. Nothing to reconcile. |
| N-3 | Copy vocabulary (Folder / Project / Tender / Search / My projects) | A rule, not a conflict — the i18n keys keep the old nouns, the strings already use the new ones. Enforced in `DESIGN.md` → Do's and Don'ts. |
| N-4 | Radius literals 6/8/10/14px vs `max(calc(var(--radius) − 4px), 0px)` | Derived, not different. `verify_design_md.py --globals` evaluates the `calc()` and proves the literals. |

---

## Needs a human — value decisions

Each row changes what renders, or what the front end must build. **One decision per row**, in the house
style: never publish both sides and call it documented.

### `[ ]` D-1 — Authority: which source wins when they disagree

The document states it is the source of truth and `packages/ui` is a downstream consumer. The design repo
states `globals.css` on `main` is the source of truth, verified against the production captures. **Every
row below inherits this answer**, so it is first.

| Option | Consequence |
| --- | --- |
| **A — code is the source, the document is intent** (what `DESIGN.md` assumes today) | A difference is a *proposal* the front end may adopt. Nothing breaks; the document's extra tokens stay prose until adopted. |
| **B — the document is the source** | Every difference becomes a front-end migration ticket, and `DESIGN.md`'s front matter would have to carry values the product does not yet render — which `verify_design_md.py` would fail, by design. Choosing B means also choosing to stage it: the front matter still follows the build, and a separate `_proposed/` token file holds the target. |

**Owner:** design owner + front-end lead. **Decision:** ______________________ **Date:** __________

### `[ ]` D-2 — `--success` and `--base-success`

The document gives `#5abc66`. The code authors `oklch(0.715 0.153 146)` (≈ `#5bbc66`) for `--success` and
`oklch(0.7148 0.1577 146.07)` (≈ `#57bc63`) for `--base-success`. Two questions in one row: which value, and
why one role has two tokens at all (`--base-success` exists only so repo CSS compiles).

**Recommended:** keep the code values (a converted hex is not an authored value), and give `--base-success` a
deletion date once its consumers are migrated. **Owner:** design + FE. **Decision:** ______ **Date:** ______

### `[ ]` D-3 — Motion: adopt the token contract, or keep it as prose

| Side | What it says |
| --- | --- |
| Document | A full contract: `--duration-color` 120ms · `--duration-enter` 200 · `--duration-exit` 150 (always faster than enter) · `--duration-slide` 180 · `--spin-duration` 800 · `--duration-spring` 220 · `--ease-out` `cubic-bezier(0.22, 1, 0.36, 1)` · `--press-scale` 0.97, plus nine rules (transform and opacity only, enter paired with exit, overlays scale from their trigger, one spinner, one spring). |
| Code (verified) | `button-variants.ts` ships `transition-all duration-150 ease-out` and `active:scale-97`. Tailwind defaults, plus a framer-motion spring for `Toggle`. `transition-all` is a thing the document's own rules forbid. |

Until the durations exist in `globals.css` they cannot be cited as tokens, so a handoff records motion as a
measured value plus the rule it should follow. The document's own divergence #3 says the doc wins and was
handed to Jesper — **confirm whether that is already in flight before opening a new ticket.**

**Owner:** design owner + FE (Jesper). **Decision:** ______________________ **Date:** __________

### `[ ]` D-4 — Elevation: two brand shadows, or the stock ramp

The document replaces the 8-step shadcn ramp with two values (`--shadow-card`, `--shadow-popover`) and
marks the stock names deprecated aliases, on its own principle that hierarchy comes from flat colour and
1px borders. The code ships the stock ramp. **This changes rendered output** — anything on `--shadow-sm`
or `--shadow-md` picks up a softer, wider shadow.

**Owner:** design owner + FE. **Decision:** ______________________ **Date:** __________

### `[ ]` D-5 — Tokens the document has and the code does not

Decide each, because they are not one question. None of them can appear in `DESIGN.md`'s front matter until
it is in the build.

| Token | The case for adopting it | Note |
| --- | --- | --- |
| `--sidebar-hover` | **The strongest.** Today the rail hovers on the same token it uses for active (`--sidebar-accent`), so hover and selected are indistinguishable — a real defect, and the document's #9 was raised to fix it. | Pairs with C-2. |
| `--pin`, `--pin-fill` | The map draws two colours; one token could never express it, and the document's Figma value (`green-05`) was never what shipped. | Low risk: set to what already renders. |
| `--success-foreground` | Has a real consumer. | Low risk. |
| `--space-*` (8 steps) | Would make spacing citable at all — today `--spacing: 0.25rem` is the only token and Tailwind generates the multiples, so a measured 10px maps to nothing. | See D-6. |
| `--type-*` (29 styles) | Would make text sizes citable instead of component-prop-only. | Large surface; probably decline and keep component + prop. |
| `--radius-full` | Every button and pill is fully round; today that is Tailwind's `rounded-full` and shows up as "not governed" in the components table. | Cheap, high clarity. |

**Owner:** design owner + FE, per token. **Decisions:** ______________________ **Date:** __________

### `[ ]` D-6 — Is the 8-step spacing scale a rule or guidance?

The document's "friendship tiers" (4 · 8 · 16 · 24 · 32 · 48 · 80 · 128px) come with a ban on half-steps
(12 / 20 / 28px), yet the shipped product uses 12px bar padding and 6px icon-to-label gaps, which its own
divergence #14 lists as exceptions. Decide: enforce the scale for **new** work (and let a checker flag
off-scale values), or treat it as guidance.

**Owner:** design owner. **Decision:** ______________________ **Date:** __________

---

## Needs a human — component behaviour

The document's own drift ledger lists **22 of 82** components differing from what ships. That is a separate
pass, not a row here; below are the ones that block design work now. Each is either a front-end ticket or a
design concession, and until it is decided a design that relies on the document's behaviour is an
**EXTENSION**, not a REUSE.

| # | Component | The difference | Who is currently better |
| --- | --- | --- | --- |
| `[ ]` C-1 | **Tabs** | The document specifies a measured sliding marker; the shipped trigger carries only `transition-colors`, so the active state blinks off one tab and on at another. The largest behavioural gap in the layout group. | Document |
| `[ ]` C-2 | **Sidebar** | Collapses to 56px (`SIDEBAR_WIDTH_ICON = '3.5rem'`, verified) against the document's 80px; and hovers on the active token. | Document |
| `[ ]` C-3 | **Progress** | Ships `transition-all` and animates `width`; the document names progress as the canonical `scaleX` + `transform-origin: left` case. Breaks two motion rules at once. | Document |
| `[ ]` C-4 | **Charts** | The document is hand-drawn SVG with no runtime; the code ships `recharts@3.8.0` (verified in `packages/ui/package.json`). Entirely different prop surfaces — anything written against one will not compile against the other. Note the document contradicts itself here: `charts.css` says amCharts while its readme says no runtime. | Code (it ships) |
| `[ ]` C-5 | **Avatar** | Cannot render a brand entity tile: no mint background, and `Avatar.Image` hard-codes `object-fit: cover`, which crops company wordmarks. Both card components work around it with a plain `<img>`. The document's #14 is open and needs a product answer. | Neither — open |
| `[ ]` C-6 | **Dialog / Sheet** | The code builds on Radix and gets the portal, focus trap and scroll lock the document's version leaves to the caller. | **Code** — a real gap in the document |
| `[ ]` C-7 | **CookieConsent** | The code owns persistence (`js-cookie`, mounts only when no decision is stored); the document's version always renders. | **Code** — the better contract |
| `[ ]` C-8 | **Pill `outline`** | The document promoted a third variant; `pill-variants.ts` ships only `default` and `secondary` (verified). | Document, but it is an EXTENSION until adopted |
| `[ ]` C-9 | **Button `destructive`** | **Not a divergence — both sides ship it.** `DESIGN.md` already records `destructive` among the shipped Button's seven variants, with the same coral → dark-red hover inversion the document specifies (verified from `button-variants.ts`, tree `8b9479aee`), and all four tokens are governed (`destructive` / `-foreground` / `-hover` / `-hover-foreground`, present in the front matter, `tokens.json` and `build/tokens.css`). The gap is **usage**: across the 30 baselines no page renders a destructive fill. The only Delete (`procurement-item-edit`) is a link button — `px-0! underline-offset-4 hover:underline h-9 px-4 py-2 … text-destructive` — and bare `bg-destructive` appears twice, both on the analytics trend indicator (an `h-4 w-4` 16px circle around a 12px `arrow-down` stroked `stroke-destructive-foreground`), not a status dot. **Evidence gap:** that Delete opens a dialog whose `dialog-open` state is still `status: pending` / `safety: unclassified`, so the confirm button — the likeliest destructive fill in the product — has never been captured. | **Neither — open.** `variant="destructive"` is a **REUSE** today, not an EXTENSION; what is undecided is whether the product *should* use a fill for destructive actions, and that cannot be settled until the dialog is captured. |

**Owner:** design owner + FE lead. Split into tickets after D-1 is answered.

---

## For the design team to fix in their own document

Not our call, and not blocking — but each one makes the document contradict itself, so an agent reading it
gets two answers.

- `[ ]` **T-1** — Divergence #4 records that 16px is removed and `--radius-2xl` should not exist, yet
  `tokens/shapes.css` still ships `--radius-2xl: 16px`.
- `[ ]` **T-2** — `Toggle.prompt.md` and `DropdownMenu.prompt.md` contradict the readme (the spring, and
  whether submenus exist). The drift ledger says the `.prompt.md` files are the stale ones — and they are
  the files agents read.
- `[ ]` **T-3** — `charts.css` closes with "Charts are built with amCharts" while the readme and all six
  chart type definitions say the system ships no chart runtime.
- `[ ]` **T-4** — The generated rules cite `nextgen-monorepo/packages/ui/dsds/` as their source. **That
  folder does not exist in the repo** (checked on `main` and on the design branches). Either it was never
  pushed or it was removed; if it exists somewhere it is the real rule source and belongs in the repo.
- `[ ]` **T-5** — "Lucide is the only icon dependency" is false: `@radix-ui/react-icons` is also declared.
  It renders nothing in 30 baselines, so Lucide is the only *measured* source, but the sentence is wrong.

---

## What happens without any of these decisions

Work does not stop, and nothing is invented:

- `DESIGN.md`'s front matter follows the build, so every citable value is what ships.
- The prose describes both sides and says which one ships, with a source tag per claim.
- A requirement that follows the document but contradicts the code becomes a `deviations[]` entry, and a
  blocking `open[]` item with `readiness.agent_ready: false` where it cannot be built.
- `verify_design_md.py` keeps the front matter honest, so the cost of an undecided row is a deviation
  entry, never a wrong number in a handoff.

**Recorded 2026-09-10**, from the source audit run on 2026-09-09. Sources: this DS's `_proposed/byggfakta-design-system-2.0/`
(`readme.md`, `CLAUDE.md`, `divergences.md`, `tokens/*.css`) and `olmero/nextgen-monorepo@main`
(tree `8b9479aee`: `globals.css`, `button-variants.ts`, `badge-variants.ts`, `pill-variants.ts`,
`sidebar/sidebar.tsx`, `text/{heading,body,caption}.tsx`, `packages/ui/package.json`).
