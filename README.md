# Sirius Design Workspace

One repository for every product's page designs, the design systems they use, and the history of what shipped each sprint. Design output is **HTML using shared Tailwind tokens** (authored with Claude — no Figma).

> **This repo follows "Model B".** The authoritative spec lives in Confluence — *Folder & Naming Standard* (structure + naming), *Workflow & Branching Guide* (process), *Adoption Blueprint* (training). `AGENTS.md` in this repo root is the executable rulebook every agent follows.

## Layout

```
products/master-design/<product>/design-<platform>/<page>/   current approved design: index.html + handoff.html + meta.json + assets/
design-system/<ds>/                                          atlas / antares packages: ds.json + tokens.json + themes/ + components/ + build/
design-system/_shared/                                       icons used by >1 product (adopted by name in each ds.json)
reference/<product>/<page>[-<state>]/                        design-capture-agent's 1:1 production snapshots (read-only pixel truth)
sprints/<sprint>/<TICKET>/                                   immutable per-ticket snapshots of what shipped
templates/page/                                              blank per-page anatomy (the format spec agents copy)
scripts/                                                     repo build tooling only (token build, page scaffold) — no browser deps
registry.json                                                lookup: <product>/<platform>/<page> -> path, DS, tiers, version, status
```

## Products

| Product slug | Design system | Notes |
| --- | --- | --- |
| `bidocean` | `antares` | Product name **OneBid** (aka BidOcean); domain `portal.bidocean.com`. Tier map: `core`↔`grande`, `lite`↔`tall` (`venti` not designed). |
| `leadmanager` | `atlas` | Not scaffolded yet. |

## Quick start

- **New page from production** → run the design-capture agent (writes `reference/`, promotes the clean `index.html` into `products/master-design/`).
- **Design change on a ticket** → branch `sprint-<n>/<TICKET>` from `main`, edit the page folder (`index.html` + `handoff.html` JSON island + `meta.json` + `registry.json` in one pass), open a PR.
- **Token change** → edit `design-system/<ds>/tokens.json`, then `npm run build:tokens` so `design-system/<ds>/build/` stays in sync.
- **Never** edit `main` directly or anything inside `sprints/`. Merging a PR is what promotes work into `products/master-design/`.

Status vocabulary (in `meta.json` and the handoff): `draft → in-review → approved` (+ `archived`).