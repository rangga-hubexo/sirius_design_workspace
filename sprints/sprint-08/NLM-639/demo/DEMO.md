# NLM-639 — demo run sheet

Everything here is **demo chrome**. It is not part of the design and never ships. The real
deliverables are the three files under `products/master-design/bidocean/design-web/project-detail/`.

Jira: https://bcisuite.atlassian.net/browse/NLM-639 (epic: NLM-637)
Branch: `sprint-08/NLM-637` (see RESUME.md — `sprint-08/NLM-639` is taken by PR #13)

---

## Before you start

Everything in this folder is branch-dependent. On `main` these files do not exist at all.

```bash
cd /Users/bciasia/Documents/Repository/sirius_design_workspace
git branch --show-current                              # must print: sprint-08/NLM-637
git status --short -- products/ sprints/ registry.json # must print nothing
npm run check                                          # must end: 0 error(s) · 67/67 passed
```

If the branch is wrong: `git checkout sprint-08/NLM-637`.

A plain `git status` will usually show `reference/bidocean/sitemap.*` and `gallery.html` as
modified or untracked. That is the capture tooling in the agents workspace regenerating them in
the background — unrelated to this ticket, and nothing to fix before a demo. Scope the check to
`products/ sprints/ registry.json` as above and ignore the rest.

---

## What to open

| Order | File | What it shows |
|---|---|---|
| 1 | `sprints/sprint-08/NLM-639/demo/index-highlight.html` | The page, with a toggle that outlines everything NLM-639 added |
| 2 | `products/master-design/bidocean/design-web/project-detail/handoff.html` | The manifest 3.1 handoff FE consumes |

Open both as `file://` URLs in Chrome before the demo starts so nothing loads live on screen.

---

## Run sheet

**1 · The page as it stands** — open `index-highlight.html`, scroll to the Contacts section.
Seven contact cards; the right-hand panel lists all seven roles in the same order.

**2 · What the ticket actually added** — click **"highlight what NLM-639 added"** in the bottom bar.
Four cards and four panel rows light up. The three above them — Owner, Solicitor (Architecture),
Solicitor (Structural Engineering) — are untouched, which is the ticket's Scope boundary holding:
*this feature adds cards, it does not redesign them.*

**3 · The awkward cases, which are the interesting part**
- **Engineer / Apex Civil Engineering** — no phone. The row and its icon stay; the value reads `-`.
  That is Spec Refiner id-5, and it is the one still-open argument (see step 6).
- **Undefined / Pinnacle Supply Co.** — the endpoint returned a blank `design_discipline`. The card
  is still shown, titled "Undefined", and the Company Role line reads "Undefined" rather than
  disappearing. That is Spec Refiner id-3, which replaced the original acceptance criterion.

**4 · More Info jumps to the card** — click any **More Info** in the right panel. Each card has its
own anchor; the summary panel and the cards are wired to each other.

**5 · The handoff** — open `handoff.html`. Point at the header bar:

```
PARTS  8 — 5 extension · 1 reuse · 2 net-new
NEW TOKENS  0
TIERS  lite + core · 1 locked
READINESS  ready
```

`NEW TOKENS 0` is the Scope boundary again — the feature reuses the existing card and proposes
nothing new. Scroll to **Parts** to show that each part carries spec, states, copy, relationships
and an fe_mapping slot.

**6 · The two negative scenarios** — in the bottom demo toolbar, find the **NLM-639 Contacts** group.
- **Dual role** — Northgate Construction Group appears twice, once as *General Contractor* and once as
  *Construction Manager*. Identical company, address and person; only the role differs. That is
  Scenario 4's no-de-duplication rule made visible.
- **No additional** — the page falls back to exactly Owner + the two Solicitor cards. The Contacts
  panel still renders those three rows, with no empty state and no placeholder. That is Scenario 5.
- **All roles** returns to the default.

**7 · Why READINESS now says ready** — `readiness.agent_ready` is `true`. It was `false` until two
things were settled, and both are worth naming:
- **OPEN-2** was a genuine contradiction: `project-detail` already ships NLM-22's null pattern, where
  rows marked `data-nullable="true"` are *hidden entirely*, while Spec Refiner id-2 mandates the
  opposite for contact details — keep the label, render `-`. The handoff refused to declare itself
  ready while that decision was outstanding. It was decided on 2026-08-18 in favour of the Spec
  Refiner, and the resulting two-conventions-on-one-page is recorded as a deviation rather than
  quietly smoothed over.
- **`fe_mapping.target`** was unfilled on all 8 parts. It is now filled from the Impact Analysis
  Report: `TabContactCard`, `TabContacts`, `SidebarContacts`, `SidebarContactCard`.

**8 · The thing to raise in the room** — **PR #13** is open on this same page from an unrelated build.
It cuts the page from 982 lines to 384, deleting the Overview, Description, Notices, Bid Result and
Pre-Bid sections, the tab bar and NLM-22's null hiding, and its own body records `npm run check` as
skipped. It needs closing or reworking before anything merges. Tracked as OPEN-7.

## Questions you should expect

**"Is this the real production page?"** No — the reference capture of production is at
`reference/bidocean/project/`. This is the master design, built on that capture.

**"Are the tokens done?"** The values exist in antares; the references do not yet. Of the 35
page-local vars, 18 match an antares value exactly, 17 were adjudicated on 2026-08-04 and each
carries its own rework target, and `--font` maps to `font.family.base`. NLM-639 itself adds **no**
new literal values and **no** new CSS classes — it inherits the existing debt rather than growing
it. Recorded in `meta.json` → `debt[]`.

**"Can FE build from this today?"** Yes. `fe_mapping.target` is filled on all 8 parts, sourced from
the Impact Analysis Report (Confluence 3623649312): `TabContactCard`, `TabContacts`,
`SidebarContacts`, `SidebarContactCard`, all in `frontendweb_react_tnlm`.

**"What is not shown here?"** Every VIS criterion is now demonstrable — VIS-05 and VIS-06 through the
**NLM-639 Contacts** toolbar group. What is *not* covered is Lite pixel truth: `reference/bidocean/project`
is a `core` capture only, and NLM-639 is titled `[Lite]`. Tracked as OPEN-4.

---

## If something goes wrong

| Symptom | Cause | Fix |
|---|---|---|
| Only 3 contact cards | you are on `main` or another branch | `git checkout sprint-08/NLM-637` |
| This folder does not exist | same | same |
| Highlight button does nothing | opened over `http://` through a server that strips inline JS | open the `file://` path directly |
| Handoff shows a red error banner | the JSON island was edited by hand | `git checkout -- products/master-design/bidocean/design-web/project-detail/handoff.html` |
