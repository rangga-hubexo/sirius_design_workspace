# AGENTS.md — Sirius Design Workspace rulebook

This is the executable rulebook every agent working in this repo follows. It is the operational version of the Confluence *Folder & Naming Standard* + *Workflow & Branching Guide*. If this file and those pages ever disagree, fix both — they must say the same thing.

## Repo map

```
products/master-design/<product>/design-<platform>/<page>/   index.html · handoff.html · meta.json · assets/
design-system/<ds>/                                          README.md (provenance) · ds.json · tokens.json · themes/ · components/ · assets/ · _proposed/ · build/
design-system/<ds>/components/                               <ds>.css (component layer a page links) · index.html (live gallery)
design-system/_shared/                                       icons/ · assets.json · _proposed/   (assets used by >1 DS)
reference/<product>/<page>[-<state>]/                        design-capture-agent's 1:1 production snapshots (read-only)
sprints/<sprint>/<TICKET>/                                   immutable snapshot: ticket.json + exact page copies
templates/page/                                              blank per-page anatomy (the format spec — copy to start a page)
scripts/                                                     repo build tooling only (build-tokens.mjs, new-page.mjs)
registry.json                                                lookup: id -> path, DS, tiers, version, status, ticket
```

## Naming — the fixed vocabularies

- **Products (canonical lowercase slugs):** `leadmanager` → DS `atlas`; `bidocean` → DS `antares`. `bidocean` is the product **OneBid** (aka BidOcean); its slug matches the production domain `portal.bidocean.com`. **Treat `onebid` / `OneBid` as the same product = `bidocean`** (aliases live in `product.json`).
- **Platforms:** folder is `design-<platform>`. Legal: `design-web`, `design-mobile`.
- **Tiers = DATA, never a folder.** Design values: `lite`, `core`, listed in `meta.json` → `tiers[]`. Each product maps design tier → app runtime tier in `product.json` → `tierMap` (bidocean: `core`↔`grande`, `lite`↔`tall`; `venti` not designed). One master page serves all tiers; per-tier locks are documented in the handoff island's `tier_locks[]`. A separate page only when a tier is a genuinely different layout — so inside one page a tier difference is *always* a lock.
- **Status — one enum:** `draft` → `in-review` → `approved` (+ `archived`). Never use `promoted` / `released` / `in-sprint` / `rejected`. (The `reference/` sitemap's capture-progress field `pending → captured → approved` is separate and is the only place `captured` is allowed.)
- **Design-system codenames:** neutral star/astronomical names, never product names. `atlas`, `antares`. New DS → an unused star name + `displayName` in `ds.json`.
- **registry.json page `id`:** `<product>/<platform>/<page>` (e.g. `bidocean/design-web/dashboard`). Keep `pages[]` alphabetical by `id`.
- **Folders:** lowercase kebab-case, ASCII, no spaces/capitals/dates/ticket keys. Exception: underscore-prefixed infra folders (`_shared`, `_proposed`).
- **Fixed HTML filenames:** always `index.html` and `handoff.html`. Never a `-v2`/`-final` suffix; version + status live in `meta.json`, not filenames.
- **Assets:** kebab-case with a type prefix (`icon-eye.svg`, `img-hero.png`).
- **Tooling split:** repo build tooling lives in `scripts/`; the heavy production-capture browser-automation lives in the **agents workspace** (`sirius_spec_sprint_agent`), never in this repo.

## Per-ticket execution sequence

1. **Preconditions** — the ticket names product, platform, and page (or clearly defines a new page). Breeze / Jira / repo unreachable → STOP. Required fields missing → ESCALATE, never guess.
2. **Resolve context** — `registry.json` → `product.json` (design_system + tierMap) → `ds.json` (adopted icons) → `tokens.json` (legal token names). This bundle is the constraint pack.
3. **Branch** — `sprint-<n>/<TICKET>` from the latest `main`. If it already exists (re-run), reuse it.
4. **Do the work — four writes that must agree, one pass:** `index.html` (token references only) · the JSON island in `handoff.html` (anatomy nodes with level, classification, fully-qualified component refs + one new changelog entry; empty/error/loading/mid-action/focus states go in `states[]` and per-tier locks in `tier_locks[]` — two separate keys, and neither is called `variants[]`, because `variant` already means a component variant (see the runbook below); any deliberate rule exception goes in `deviations[]` with a follow-up) · `meta.json` · the page's `registry.json` entry. Never touch the handoff's rendered markup or its render script.
5. **Assets & components** — follow the runbook below.
6. **Write the sprint snapshot on the same branch** — `sprints/<sprint>/<TICKET>/` with `ticket.json` + exact copies of every touched page folder (paths mirror master). Immutable after merge.
7. **Open the PR** — commit `<TICKET>: <short change>`; PR title `<TICKET> — <page>: <summary>`; body = node-path change list + classification counts + proposed items + self-check. Link the PR in Jira.
8. **Stop — never merge.** On revision, keep working the same branch; the version bumps once per ticket.

## Asset & component runbook

| Situation | Action |
| --- | --- |
| Icon already adopted by the page's DS | Use it — reference `_shared/icons/`. |
| Icon in `_shared/` but not adopted by this DS | Add its name to the DS's `ds.json` → `icons[]` (+ note in PR). |
| Icon does not exist anywhere | Create `_shared/_proposed/icon-<name>.svg`. Do NOT register it yet. Mark NET-NEW. |
| New variant of a governed component | Classification EXTENSION; document the variant in the handoff; never edit the governed spec. |
| Component does not exist in this DS | Spec to `design-system/<ds>/_proposed/<component>/`; classification NET-NEW. |
| Requirement contradicts a governed component/token | Classification CONFLICT → STOP that node, raise a Design Challenge, escalate. |

Promotion out of `_proposed/` is never part of the ticket PR — it is a separate follow-up on the design owner's explicit instruction.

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

## registry.json conflict avoidance

Every ticket edits `registry.json`, so it is the top merge-conflict point. Keep `pages[]` alphabetical by `id`; touch only your own entry; on conflict, rebase on latest `main` and re-apply only your entry.

## Self-check before opening the PR

- Page folder has exactly four items: `index.html`, `handoff.html`, `meta.json`, `assets/`.
- JSON island parses; every anatomy node has `level`, `classification`, and a fully-qualified `component` ref.
- New changelog entry for this ticket exists; the rendered CHANGED/NEW badges match it.
- `meta.json`, the island header, and `registry.json` agree on version / status / ticket / design system.
- No raw hex; every value references a token in the DS `tokens.json`; every icon is adopted (or properly proposed).
- One design system on the page (or `meta.json` sets `"migration": true`).
- `status` ∈ {draft, in-review, approved, archived}; `tiers[]` set; app runtime tiers resolvable via `product.json` → `tierMap`.
- NET-NEW items sit in the right `_proposed/` and are flagged in the inventory.
- Sprint snapshot written (`ticket.json` + exact page copies); nothing inside `sprints/` was modified.
