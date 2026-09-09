# Byggfakta Design System 2.0 — intake from the design team

**Status: PROPOSED input.** This folder is the design team's own description of the system, handed
over by Maureen on 2026-09-09. It sits in `_proposed/` because nothing in it is governed yet: per
`AGENTS.md`, promotion out of `_proposed/` is a separate follow-up on the design owner's explicit
instruction, never part of a ticket PR.

## What this is

- A Claude Design project export: **"Byggfakta Design System 2.0"**, namespace
  `ByggfaktaDesignSystem_ec243f`, share URL
  `https://claude.ai/design/p/ec243f3c-c0b2-4ee0-8915-c30d489a4ef0` (org-scoped, login-gated —
  agents cannot read the link; they read this folder).
- Exported 2026-09-09 11:59 as `Byggfakta Design System 2.0.zip` (md5 `e7e6a8bf93ff7c72363d25bd41d40a9b`).
- Its own provenance (see `readme.md` → Sources): read from `olmero/nextgen-monorepo`
  (`docs/design/design.md`, `packages/ui/src/styles/globals.css`, `packages/ui/src/components/**`,
  the frontend app and locale files) plus the Figma "Shadcn UI kit" variable collections.

## What was copied, and what was left out

| Kept | Why |
| --- | --- |
| `tokens/*.css` (7 files) | the team's semantic names, type styles, spacing, radii, shadows, motion tokens |
| `components/<group>/<name>/` — `.jsx`, `.d.ts`, `.prompt.md`, `.card.html` (85 folders) | props, states, usage guidance, rendered state cards |
| `dsds-rules/*.md`, `dsds-rules.md` | per-component MUST / MUST-NOT checklists and "not for" tables |
| `CLAUDE.md`, `readme.md`, `divergences.md`, `project-information-gaps.md`, `plans/` | hard rules, inventory, drift ledger, decisions, open gaps |
| `guidelines/*.html` | foundation cards (colour ramps, type, spacing, motion, states) |
| `_ds_manifest.json`, `_adherence.oxlintrc.json` | component/token manifest; the adherence lint rules (reference for a future prototype check) |
| `SmartTactics.dc.html` | the one screen the export carried, as an example of composition |
| `assets/fonts/*.woff2`, `assets/*.svg` | the product font (also in `packages/ui`) and the logo files |

| Left out | Why |
| --- | --- |
| `uploads/` (3.0 MB) | earlier Claude Design renders of a company page, not production captures |
| `assets/*.png` (6.1 MB) | sample imagery, not design-system content |
| `scraps/`, `_ds_bundle.js`, `support.js`, `tweaks-panel.js`, thumbnails | Claude Design runtime and scratch |

Other screens named in `readme.md` (`HomeScreen.dc.html`, `ProjectInformation*.dc.html`) were **not**
in this export. Ask for a fresh export if they are needed.

## Role — what agents may and may not take from here

**May use, with a citation to this folder:**

- design-context: component vocabulary (Pill vs Badge vs NumberBadge…), required states per
  component, copy rules (sentence case, no emoji, Folder / Project / Tender) for the Object, State
  and Explanation columns.
- design-creation: the hard rules in `CLAUDE.md`, per-component `.prompt.md`, the
  "reaching for the wrong one" table, and `divergences.md` — to classify REUSE / EXTENSION / NET-NEW
  and to write `deviations[]` / `open[]` when a requirement contradicts what ships.
- design-capture: the state lists in `components/**/*.card.html` as a seed for a page's
  `states.json` (trigger classification stays human).

**Must not use:**

- Token **values** or `css_var` names. Those come from `design-system/nextgen/tokens.json`
  (transcribed from `globals.css` on `main`, verified against 18 captures) and
  `build/tokens.flat.json`. `tokens/colors.css` here uses the bare `--primary` naming; the
  governed export name is `--color-primary`.
- Anything as a per-page handoff. The page contract is the manifest-3.1 island.

## Known conflicts with what ships (measured 2026-09-09)

- **Authority claim.** `CLAUDE.md` and `readme.md` declare this project the single source of truth and
  `packages/ui` a downstream consumer. The design repo takes the opposite stance: the shipped
  `globals.css`, verified by capture, is the value authority. This is a decision for the design owner,
  not for an agent. Until it is made, every handoff that cites a rule from here says so.
- **Colours.** 50 semantic colour tokens exist in both; 48 are hex-identical. `--success` and
  `--base-success` differ by one hex step (`#5abc66` here vs `#5bbc66` / `#57bc63` from the oklch
  in `globals.css`). Here-only: `--pin`, `--pin-fill`, `--sidebar-hover`, `--success-foreground`.
  Code-only: 14 chart tokens and the Radix / Sonner vendor values.
- **Tokens that `globals.css` does not declare:** `--radius-2xl`, `--radius-full`, the eight
  `--space-*` steps, 29 `--type-*` styles, every `--duration-*` / `--ease-*` motion token.
- **Behaviour.** The export's own drift ledger: 22 of 82 components differ from `packages/ui`
  (Tabs sliding marker, sidebar 80 px vs shipped 56 px, brand shadows vs stock ramp, charts as SVG
  vs recharts, …).
- **Internal inconsistencies noted by the export itself or found on read:** divergence #4 says
  `--radius-2xl` is removed while `tokens/shapes.css` still ships it at 16 px; the drift ledger flags
  `Toggle.prompt.md` and `DropdownMenu.prompt.md` as stale.
- **Unverifiable claims:** the rules say they were generated from `packages/ui/dsds/`; that folder
  does not exist on `main` nor on the `claude-ui` / `design/color-primitive-layer` branches. A
  "Nomenclature Guide" is referenced but absent.

## Source audit 2026-09-09 — what this export got wrong

Four of its claims were checked against `olmero/nextgen-monorepo@main` (tree `8b9479aee`) while writing
`../../DESIGN.md`. It is accurate on rules and on colour; it is **not** a reliable source for component APIs:

- **Typography — incomplete.** `_componentTypography` had been transcribed from this export: Heading's five `as`
  levels and two Body sizes. `text/{heading,body,caption}.tsx` show a second axis on Heading (`size`: 7xl/3xl/2xl/base/
  sm/xs, including the 72px the home greeting uses) and six Body sizes. `tokens.json` is now read from those files.
- **Button — six variants listed, seven ship.** `nude` was missing from the export's prompt.
- **Pill — the export's `outline` does not ship.** `pill-variants.ts` has `default` and `secondary` only, which its own
  divergence #15 said; the prose had to say EXTENSION, not REUSE.
- **Badge — 8 variants ship**, including the camelCase `whiteBg` the export flagged as a defect. Confirmed.
- **"Lucide is the only icon dependency" — false.** `@radix-ui/react-icons` is also declared in
  `packages/ui/package.json`. It renders nothing in the 30 baselines, so Lucide is the only *measured* source, but the
  sentence as written was wrong.

Everything above is now enforced by `scripts/capture-production/verify_design_md.py`, which requires each
`_componentTypography` component to name the source file it was read from.

## Planned derivations (each generated, each citing this folder)

- **Done 2026-09-09 — `design-system/nextgen/DESIGN.md`.** Prose rules quoted from this export with `(export: …)` tags;
  values from `tokens.flat.json`; lint 0 errors. Motion tokens, brand shadows, `pin`, `sidebar-hover`, `radius-2xl` and
  `space-*` from this export are described in prose as *not shipped* and are NOT in the front matter.
- **Done 2026-09-09 — `icons.json` + `media.json` + `assets/`.** Measured from the baselines, not from this export;
  the export's `assets/fonts/` was the copy source for the two woff2 files (they are the repo's own files).

1. Component cards `design-system/nextgen/components/<name>.json` — variants from the repo,
   measurements from capture, states and rules from here.
2. `states.json` seeds per page.
3. `design-system/nextgen/DESIGN.md` prose (front matter generated from `tokens.flat.json`).
