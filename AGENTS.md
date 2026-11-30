# AGENTS.md — Sirius Design Workspace rulebook

This is the executable rulebook every agent working in this repo follows, and it is **the source of truth for the runbook** (decided 2026-08-05). The Confluence pages *Folder & Naming Standard*, *Workflow & Branching Guide*, and *Design Creation Agent* §7 **summarise** this file; they are not second copies of it. If this file and a page ever disagree, this file wins — change the rule here first, then re-summarise there.

## Repo map

```
products/master-design/<product>/design-<platform>/<page>/   index.html · handoff.html · meta.json · assets/
design-system/<ds>/                                          README.md (provenance) · ds.json · tokens.json · themes/ · components/ · assets/ · _proposed/ · build/ · DESIGN.md (generated context, google-labs-code/design.md format) · icons.json + media.json (only when the DS ships its own icon/asset set instead of _shared/)
design-system/<ds>/assets/icons/                             the DS's OWN icon files — every DS has one. atlas · antares: GENERATED subset of _shared/icons/ (build-ds-icons.mjs); nextgen · cirrus: the product's own set (gen_assets.py)
design-system/<ds>/components/                               <ds>.css (component layer a page links) · index.html (live gallery)
design-system/_shared/                                       icons/ (the FULL 214-glyph tnlm set — source for build-ds-icons, not read by pages) · assets.json · media/ · media.json · _proposed/   (assets used by >1 DS)
reference/<product>/<page>[-<state>]/                        design-capture-agent's 1:1 production snapshots (read-only)
sprints/<sprint>/<TICKET>/                                   immutable snapshot: ticket.json + exact page copies
templates/page/                                              blank per-page anatomy (the format spec — copy to start a page)
templates/sprint-ticket/ticket.json                          contract for the sprint snapshot record
scripts/                                                     repo build tooling only (build-tokens · new-page · build-registry · extract-icons · build-ds-icons · extract-assets · test-handoff-validator · build-pages-site · sync-master-tokens)
registry.json                                                GENERATED index (build-registry.mjs) — meta.json is the source of truth
```

## The two source-of-truth rules

- **`meta.json` is the source of truth for a page; `registry.json` is generated from it.** Never hand-edit `registry.json` — run `npm run build:registry`. It is committed on purpose (like `design-system/<ds>/build/`) because every agent reads it first. On a merge conflict: rebase on latest `main`, then regenerate. `npm run check` fails the build when the index has drifted from the meta files.
- **The handoff island contract is the validator that ships inside `templates/page/handoff.html`.** It is executable, so it wins over any prose — including this file. `npm run check` runs it through `scripts/test-handoff-validator.mjs`.

### One handoff format: manifest 3.1

Adopted 2026-08-06 (`7446f63 feat(handoff): adopt design manifest 3.1 as the handoff format`). Only `kind: "parts"` islands are legal in new work.

**Superseded — do not follow, and do not copy vocabulary from:** the manifest **1.2** lineage, retired in the agents workspace to `sirius_spec_sprint_agent/archive/handoff-manifest-1.2/` (the carrier, `HANDOFF-SPEC.md`, the island fixture and `build-handoff.py`), and its Confluence page, now titled *[UNUSED] Developer Handoff Template*. 1.2 used `anatomy[]` with `level` (`widget|section|component|atom`), `depth`, `page_structure`/`page_css`, and a `CONFLICT` classification. **None of those exist in 3.1** — that is where the stale `anatomy`/`level` wording in earlier versions of this file came from.

`scripts/handoff-export.py` is the one 1.2-era tool **not** retired: it stayed in `sirius_spec_sprint_agent/scripts/` and reads both shapes, detecting the version from the island's structure rather than its `version` string, so a hand-edited version field cannot change how a file is read. Use it to read a handoff — never parse the rendered HTML.

Thirteen of the fourteen `bidocean` pages still carry a pre-3.1 island. They are lifted by the ticket that next touches them (migrate-on-touch), not in a bulk migration PR.

Two 1.2 rules that were never about the manifest version and still hold: **read the island, never parse the rendered handoff HTML** (a ~100 KB DOM is not a data source), and **`css_var` comes from `design-system/<ds>/build/tokens.flat.json`** — its keys are the exported variable names minus the leading dashes, so `css_var = "--" + key`. Never kebab-case a token name by hand: values are written `var(--name, fallback)`, so a wrong variable name renders the fallback and the page silently shows the wrong number (Antares exports `--spacing-3: 24px`; the retired build's `--space-*` scale is half-size).

## Naming — the fixed vocabularies

- **Products (canonical lowercase slugs):** `leadmanager` → DS `atlas`; `bidocean` → DS `antares`. `bidocean` is the product **OneBid** (aka BidOcean); its slug matches the production domain `portal.bidocean.com`. **Treat `onebid` / `OneBid` as the same product = `bidocean`** (aliases live in `product.json`).
- **Platforms:** folder is `design-<platform>`. Legal: `design-web`, `design-mobile`.
- **Tiers = DATA, never a folder.** Design values: `lite`, `core`, `pro`, listed in `meta.json` → `tiers[]`. Each product maps design tier → app runtime tier in `product.json` → `tierMap` (bidocean: `core`↔`grande`, `lite`↔`tall`, `pro`↔`venti`; venti not yet shipped). One master page serves all tiers; per-tier locks are documented in the handoff island's `tier_locks[]`. A separate page only when a tier is a genuinely different layout — so inside one page a tier difference is *always* a lock.
- **Regions = DATA too, never a folder** (region-split products; decided 2026-09-28 for leadmanager). One build can serve several regions whose screens differ by the logged-in account (leadmanager: `userData.source` `ANZSVC` / `ASIASVC`). `product.json` → `regionMap` maps design region → runtime value, like `tierMap`; `meta.json` → `regions[]` lists the regions a master serves and the island's `page.regions[]` must match it (a public route has none; a page one region lacks lists only the other). One master serves every region, so a regional difference inside a page is always a **lock**. Locks — `region_locks` and `tier_locks` — are authored ONCE in `product.json` (`shell`: the app frame, on every page; `pages.<page>`: that page) and copied into each island by `gen_island`, which keeps islands generated and sealed. Every row names the capture that proves each side (`evidence.<side>`) plus the strings that prove it (`quotes` / `absent`), checked by `verify_locks.py` in the agents workspace and by `build-registry --check` (evidence exists). A difference the code has but no capture shows is not a row. `region_locks` is an OPTIONAL island key (required once `page.regions` has more than one entry), so manifests of other products stay valid. A tier whose layout is a genuinely different component gets its own master at the same route, named `<page>-<tier>` (leadmanager `dashboard-lite`); route uniqueness is per product + tier.
- **Status — one enum:** `draft` → `in-review` → `approved` (+ `archived`). Never use `promoted` / `released` / `in-sprint` / `rejected`. (The `reference/` sitemap's capture-progress field `pending → captured → approved` is separate and is the only place `captured` is allowed.)
- **Design-system codenames:** neutral star/astronomical names, never product names. `atlas`, `antares`. New DS → an unused star name + `displayName` in `ds.json`.
- **registry.json page `id`:** `<product>/<platform>/<page>` (e.g. `bidocean/design-web/dashboard`). Keep `pages[]` alphabetical by `id`.
- **Folders:** lowercase kebab-case, ASCII, no spaces/capitals/dates/ticket keys. Exception: underscore-prefixed infra folders (`_shared`, `_proposed`).
- **Fixed HTML filenames:** always `index.html` and `handoff.html`. Never a `-v2`/`-final` suffix; version + status live in `meta.json`, not filenames.
- **Assets:** kebab-case with a type prefix (`icon-eye.svg`, `img-hero.png`).
- **Tooling split:** repo build tooling lives in `scripts/`; the heavy production-capture browser-automation lives in the **agents workspace** (`sirius_spec_sprint_agent`), never in this repo.

## Per-ticket execution sequence

1. **Preconditions** — the ticket names product, platform, and page (or clearly defines a new page). Breeze / Jira / repo unreachable → STOP. Required fields missing → ESCALATE, never guess.
2. **Resolve context** — `registry.json` → `product.json` (design_system + tierMap) → `ds.json` (adopted icons + media) → **`design-system/<ds>/DESIGN.md`** when it exists (the DS context: roles, rules, states, and the generated colour/component/icon/asset tables — read it before the CSS; its front matter is generated from the same files, so a value there is never a second source) → `tokens.json` / `build/tokens.flat.json` (legal token names and `css_var`) → `components/<ds>.css` (governed inventory) → `icons.json` + `media.json` if present, else `_shared/assets.json`. This bundle is the constraint pack. Regenerate DESIGN.md with `scripts/capture-production/gen_design_md.py` (agents workspace) after any token or component-layer change; never edit its front matter or `gen:` regions by hand. **Prove it still traces to its sources with `scripts/capture-production/verify_design_md.py --product <slug>`** — it fails on an invented or dropped token, a component slot the CSS does not govern, an icon with no file or no baseline, or a typography entry with no recorded source file; `--globals <globals.css>` extends the check to the value authored in the front end, evaluating a derived `calc()` rather than trusting a literal. A DESIGN.md that has not passed it is not a constraint pack. Where a DS's document and its code disagree, the open rows live in `design-system/<ds>/RECONCILIATION.md` with an owner per row; an agent records the difference as a `deviations[]` entry and, where it cannot build, a blocking `open[]` item — it never picks a winner.
3. **Resolve the page source — in this order, and record which one was used.**
   - **In-flight check first.** Ask the git provider for open PRs touching `<page path>/**`. Same ticket → re-run, reuse that branch. A *different* ticket → **ESCALATE** with the three options (wait for merge · branch from that PR's head · proceed from `main` accepting the conflict). Never pick silently — the newest approved design may be sitting in that PR, not in `main`.
   - **BASE A — master.** `products/master-design/<product>/design-<platform>/<page>/index.html` exists → build on it. If the page's `reference` capture is newer than `meta.updated_at`, add a **drift warning** to the PR body; it is not a stop.
   - **BASE B — capture.** No master yet → promote from `meta.reference` (`baseline.html`). Only when `verify-report.json.passed === true` **and** `capture-meta.json.capture_progress !== "pending"`. Otherwise STOP and ask for a re-capture — never design on unverified pixel truth.
   - **BASE C — template.** Neither exists → `templates/page/`, and only when the ticket defines the new page explicitly. Otherwise ESCALATE.
   - A capture that arrives *after* a master already exists **never overwrites it**. It lands in `reference/` only; the difference becomes a reconciliation ticket, and the page records `reconciled_with_capture`.
4. **Branch** — `sprint-<n>/<TICKET>` from the latest `main`. If it already exists (re-run), reuse it.
5. **Do the work — three writes that must agree, one pass, then regenerate the index:**
   - `index.html` — token references only. **One exception:** the prototype state bar, the block between `<!-- state-bar:start -->` and `<!-- state-bar:end -->`, marked `[data-review-ui]`. It is review UI, never product UI: raw hex is allowed inside it and nowhere else, it is written only by `inject-state-bar.mjs` (agents workspace) from the page's state worksheet, and it is never edited by hand.
   - **States** — which states a prototype has, which of them are chips in the bar and which are reached by clicking, and where each one comes from, follow the rulebook in the **agents workspace**, `sirius_spec_sprint_agent/template/design-creation/prototype-templates.md`, beside the scripts that apply it (the same split design-capture uses: tooling and its templates there, output here). A required state with no capture and no ticket copy is shown as a `missing` chip and filed in `open[]`; it is never drawn.
   - The JSON island in `handoff.html` — **manifest 3.1, `kind: "parts"`**. 18 required top-level keys: `manifest_version` `kind` `page` `version` `status` `ticket` `contract_split` `resolve_from_ds` `translation_rules` `readiness` `requirements` `overview` `parts` `token_delta` `tier_locks` `changelog` `deviations` `open`. Every part needs `id` `callout` `name` `classification` `component` `change` `spec[]` `states{}` `copy{}` `relationships{}` `fe_mapping{}`. `classification` ∈ `REUSE | EXTENSION | NET-NEW | MOVED | REMOVED`. `changelog[0]` must repeat the manifest's own `version` and `ticket`. `page.tiers[]` must match `meta.json`. `page.regions[]` (region-split products) must match `meta.json` too, and a multi-region page carries `region_locks[]` (optional key otherwise). Requirement ids: `VIS-*` are design-owned and verifiable here, `FUNC-*` belong to the Jira acceptance criteria and are only listed. Never touch the handoff's rendered markup or its render script.
   - `meta.json` — status · version · ticket · tiers · source · reference · debt[] · route · access.
   - Then `npm run build:registry` — the page's registry entry is generated, never typed.
   - **Pre-3.1 island (`meta` + `anatomy` + `variants`)?** Lift it to manifest 3.1 as part of this ticket (migrate-on-touch) and set `manifest_migrated_to_3_1: true` in the sprint record. 13 of the 14 bidocean pages are still on the old shape.
   - **`CONFLICT` is not a classification** — the manifest's enum has no such value. A requirement that contradicts a governed component becomes an `open[]` entry with `blocking: true` and `readiness.agent_ready: false` (the validator enforces that pair), plus a Design Challenge. That is how a conflict blocks a page.
6. **Assets & components** — follow the runbook below.
7. **Write the sprint snapshot on the same branch** — `sprints/<sprint>/<TICKET>/` with `ticket.json` (contract: `templates/sprint-ticket/ticket.json`) + exact copies of every touched page folder (paths mirror master). Immutable after merge. `pr.merged_at` stays `null` — the agent never merges and nobody backfills it by hand.
8. **Open the PR** — commit `<TICKET>: <short change>`; PR title `<TICKET> — <page>: <summary>`; body = part-level change list + classification counts + proposed items + base used + drift warnings + self-check. Link the PR in Jira.
9. **Stop — never merge.** On revision, keep working the same branch; the version bumps once per ticket, decided at PR-open time, and the bump ships **inside** the PR — never as a post-merge edit, because nothing may write to `main`.

## Asset & component runbook

| Situation | Action |
| --- | --- |
| Icon already in the page's DS | Use it — reference `design-system/<ds>/assets/icons/` (the path is `icons.json` → `file`). |
| Icon in `_shared/icons/` but not in this DS's folder (the app does not use it yet) | Add its name to the DS's `ds.json` → `iconsPinned[]`, run `npm run build:icons` (+ note in PR). Never copy the file by hand and never edit `icons[]` — both are generated. |
| Icon does not exist anywhere | Create `_shared/_proposed/icon-<name>.svg`. Do NOT register it yet. Mark NET-NEW. |
| Illustration / logo / mask / feature art | **Not an icon** — resolve from `_shared/media.json` (shared) or `design-system/<ds>/media.json` (product-specific), by the DS `name`, and check it is in `ds.json` → `media[]`. |
| That asset does not exist anywhere | It is art, so it comes from the front-end or the designer, never from `_shared/icons/`. Add it upstream in `frontendweb_react_tnlm` and re-run `npm run build:assets`, or park it in `_shared/_proposed/` and mark NET-NEW. |
| New variant of a governed component | Classification EXTENSION; document the variant in the handoff; never edit the governed spec. |
| Component does not exist in this DS | Spec to `design-system/<ds>/_proposed/<component>/`; classification NET-NEW. |
| Requirement contradicts a governed component/token | **This is not a classification** — the 3.1 enum has no `CONFLICT` value and the validator rejects it. Add a **blocking** `open[]` entry paired with `readiness.agent_ready: false` (the validator enforces the pair), raise a Design Challenge, and stop that page. Same rule as step 5 above. |

Promotion out of `_proposed/` is never part of the ticket PR — it is a separate follow-up on the design owner's explicit instruction.

**`_shared/icons/` and `_shared/media/` are GENERATED — never drop a file into either by hand.** `extract-icons.mjs` opens with `fs.rmSync` on `icons/` and `extract-assets.mjs` does the same to `media/`, so a hand-added file disappears at the next refresh with no error, and `extract-assets.mjs` overwrites `ds.json` → `media[]` wholesale so hand-added adoptions go too. The source of truth is upstream: the IcoMoon project for icons, `frontendweb_react_tnlm/apps/*/src/assets/` for media. Fix it there, then re-run.

**Each tnlm-font DS carries its own icon folder** (decided 2026-11-11). `design-system/atlas/assets/icons/` and `design-system/antares/assets/icons/` hold only the glyphs their app uses — byte-identical copies of `_shared/icons/`, same `icon-<name>.svg` filenames — and `ds.json` → `icons[]` lists exactly that folder. Both are written by `scripts/build-ds-icons.mjs` (`npm run build:icons`), which takes the union of (1) what `apps/<app>/src` renders at `frontendweb_react_tnlm` `origin/master` (read with `git archive`, never the local checkout), (2) what production captures saw (`icons.json`, including its `unresolved[]`), and (3) the hand-maintained `ds.json` → `iconsPinned[]`; `ds.json` → `iconsProvenance` records the commit and counts. A glyph name that is also an English word (`bold`, `login`, `number`) counts only in an icon context, never as a bare string. `_shared/icons/` stays the full 214-glyph set because both apps ship the whole font and it is the source the folders are copied from; an icon neither app uses lives only there. Refresh order: `extract-icons.mjs` (artwork) → `npm run build:icons` (per-DS subset) → `gen_assets.py` (agents workspace, capture index). `npm run check` runs `build-ds-icons.mjs --check`, which fails on a missing, extra or hand-edited file and on `icons[]` disagreeing with the folder or with `icons.json`. The 60 glyphs both apps use exist in both folders on purpose: a DS's folder is its complete icon set, so neither DS reads the other's.

**The two sets are different asset classes and the type prefix is what keeps them apart.** `icons/` is 214 monochrome 24×24 `currentColor` font glyphs; `media/` is multi-colour art with varied viewBox and no counterpart in the `tnlm-icon` font. Eleven media files kebab down to a name that already exists as a glyph (`arrow-down`, `briefcase`, `lock`, `task`, `export`, …), so `img-arrow-down` and `icon-arrow-down` are different assets. Never derive one name from the other, and read `fe_path` / `fe_class` from the index rather than inferring it from a filename.

**`media/` is flat on purpose — do not reorganise it into per-type subfolders** (decided 2026-08-11). Asset type is DATA: the `type` field in `media.json` plus the filename prefix, the same rule as tiers. Three reasons it is not a folder. The prefix is collision-proof and a folder is not — with `_shared/illustrations/lock.svg` the only thing separating it from the `lock` glyph is its directory, so anything keyed by basename (a sprite map, a flat index) collides, while `illus-lock` cannot. Keeping both prefix and folder writes the type twice (`media/illustrations/illus-no-project.svg`), and AGENTS.md mandates the prefix, so the folder is the redundant half. And the folder has to be named for the union of what it holds, which is not just illustrations and logos — it is also 5 masks, 3 mocks, 2 emoji and a file-type icon. The one thing a JSON field genuinely cannot express is path-based governance: if brand assets ever need a reviewer that other media does not, splitting `logos/` out so CODEOWNERS can address it is the right reason to revisit this — no other reason is.

## New page (not yet in registry)

1. Confirm the page truly does not exist under any product/platform in `registry.json`.
2. Copy `templates/page/` into `products/master-design/<product>/design-<platform>/<page>/` (kebab-case), fill `index.html` + `meta.json`.
3. Add the `registry.json` entry in alphabetical position by `id`.
4. First version `0.1.0` while draft; becomes `1.0.0` at first approved merge. (Pages seeded from a production capture are promoted by the design-capture-agent — see the *Design Capture Agent* page.)

## Versioning

- **patch** (x.y.Z): copy or token tweak; no anatomy node added/removed/changed.
- **minor** (x.Y.0): anatomy changed — nodes added, removed, or a variant/size/behavior changed.
- **major** (X.0.0): page redesigned — anatomy substantially replaced.
- One bump per ticket, decided at PR-open time.

## meta.json fields that carry rules

- **`ticket`** — the Jira key of the last ticket that changed this page (a page built by a strategic design in HDW carries the HDW project id, or the roadmap ref such as `SRSSANDBOX-F-2`, until a Jira design ticket takes it over), or `null` while no design ticket has touched it yet. `null` is legal only when `source !== "design"`; `""` is legal only inside `templates/`. Updated only by a change that bumps the version.
- **`source`** — `design` | `capture` | `template`: where the current master came from.
- **`reference`** — the page's capture folder, or `null`. This is the **explicit join** to the capture layer, paired with `master_page` in `capture-meta.json`. Reference folder names are capture history and follow production routes; master page names follow Model B — so `project` ↔ `project-detail`, `project-pipeline` ↔ `project-tracker`, `setting` ↔ `settings`. **Never pair them by slug similarity, and never rename a reference folder to force a match.**
- **`debt[]`** — a rule knowingly not met yet, each entry `{ rule, reason, granted_by, granted_at, follow_up }`. An **approved** page may carry debt, but every entry must name a follow-up Jira ticket; `build-registry.mjs --check` fails otherwise. `debt` replaces the old ad-hoc `pr_gate_rules_not_yet_met`, and a `no-raw-hex` entry is what "not tokenised yet" means — there is no separate `tokenized` field.
- **`access`** — `public` | `authenticated` | `gate`. The capture agent's work-list is every page with a `route` and `reference: null`; `access` tells it whether a session or an invite token is needed. Link-following alone will never find `/login`, `/account/*`, or `/main/notification`.
- **`coverage_gaps[]` · `supersedes[]` · `reconciled_with_capture`** — machine-readable facts. `notes` is prose for humans and is never parsed.

## Self-check before opening the PR

- Page folder has exactly four items: `index.html`, `handoff.html`, `meta.json`, `assets/`.
- A master that carries `<style id="<ds>-tokens">` carries the CURRENT token build. The design-creation agent keeps a sibling master's `<head>` when it builds a new page and inlines `build/tokens.css` only into a page with no such block, so a stale block hands every new page an old token set and a newer token renders nothing. After `npm run build:tokens` run `npm run build:master-tokens`; `npm run check` fails on a stale block. A page where the sync would change or remove a value the page itself reads is reported and left alone.
- A page with an app shell marks its content area with `<main>` or `role="main"`; the shell (sidebar, top bar) sits outside it. The design-creation agent builds every NEW page of a product from a sibling master: it keeps everything outside that landmark byte-identical and writes only inside it. A sibling with no landmark makes the agent redraw the whole document, and the shell comes out wrong (HBXPILM-F-379, 2026-11-30: the sidebar rendered as a horizontal block). The attribute changes no pixel. Capture promotion adds it; a master without it is fixed on sight.
- `npm run check` passes: the handoff island satisfies the shipped manifest 3.1 validator, and `registry.json` is in sync with every `meta.json`.
- New `changelog[0]` entry for this ticket; its `version` and `ticket` repeat the manifest's own.
- `meta.json`, the island `page` block, and the generated registry entry agree on version / status / ticket / tiers / design system.
- No raw hex outside `[data-review-ui]`; every value references a token in the DS `tokens.json`; every icon is adopted (or properly proposed).
- The state bar is present and generated from the worksheet, and `verify-state-bar.mjs` exits 0 on the page.
- Every `missing` chip, `not-wired` interaction and unknown state requirement has an `open[]` item.
- One design system on the page (or `meta.json` sets `"migration": true`).
- `status` ∈ {draft, in-review, approved, archived}; `tiers[]` set; app runtime tiers resolvable via `product.json` → `tierMap`.
- NET-NEW items sit in the right `_proposed/` and appear in the manifest.
- Any blocking `open[]` item is paired with `readiness.agent_ready: false`.
- Sprint snapshot written (`ticket.json` + exact page copies); nothing inside `sprints/` was modified.
