# NLM-637 — demo run sheet

Everything here is **demo chrome**. It is not part of the design and never ships. The real
deliverables are the three files under `products/master-design/bidocean/design-web/project-detail/`.

Jira: https://bcisuite.atlassian.net/browse/NLM-637
Branch: `sprint-08/NLM-637`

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
| 1 | `sprints/sprint-08/NLM-637/demo/index-highlight.html` | The page, with a toggle that outlines everything NLM-637 added |
| 2 | `products/master-design/bidocean/design-web/project-detail/handoff.html` | The manifest 3.1 handoff FE consumes |

Open both as `file://` URLs in Chrome before the demo starts so nothing loads live on screen.

---

## Run sheet

**1 · The page as it stands** — open `index-highlight.html`, scroll to the Contacts section.
Seven contact cards; the right-hand panel lists all seven roles in the same order.

**2 · What the ticket actually added** — click **"highlight what NLM-637 added"** in the bottom bar.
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
READINESS  blocked
```

`NEW TOKENS 0` is the Scope boundary again — the feature reuses the existing card and proposes
nothing new. Scroll to **Parts** to show that each part carries spec, states, copy, relationships
and an fe_mapping slot.

**6 · Why READINESS says blocked** — this is the strongest thing to show, not the weakest.
`readiness.agent_ready` is `false` because **OPEN-2** is blocking:

> `project-detail` already ships a null pattern from NLM-22 — rows marked `data-nullable="true"`
> are *hidden entirely*. NLM-637's Spec Refiner id-5 mandates the opposite for contact details:
> keep the label, render `-`. Two contradictory conventions on one page.

The handoff refuses to declare itself ready while a human decision is outstanding. It names the
decision, names the owner, and stops. That is the system working, not failing.

---

## Questions you should expect

**"Is this the real production page?"** No — the reference capture of production is at
`reference/bidocean/project/`. This is the master design, built on that capture.

**"Are the tokens done?"** The values exist in antares; the references do not yet. Of the 35
page-local vars, 18 match an antares value exactly, 17 were adjudicated on 2026-08-04 and each
carries its own rework target, and `--font` maps to `font.family.base`. NLM-637 itself adds **no**
new literal values and **no** new CSS classes — it inherits the existing debt rather than growing
it. Recorded in `meta.json` → `debt[]`.

**"Can FE build from this today?"** Not yet, and the handoff says so plainly:
`fe_mapping.target` is unfilled on all 8 parts because the FE component names were never supplied
to design. They come from the NLM-637 Impact Analysis Report or from code-connect.

**"What is not shown here?"** Two acceptance criteria are specified in the handoff but not yet
rendered on the page: **VIS-05** (one company holding two roles → two cards, no de-duplication)
and **VIS-06** (a project with no additional contacts). Say it before someone finds it.

---

## If something goes wrong

| Symptom | Cause | Fix |
|---|---|---|
| Only 3 contact cards | you are on `main` or another branch | `git checkout sprint-08/NLM-637` |
| This folder does not exist | same | same |
| Highlight button does nothing | opened over `http://` through a server that strips inline JS | open the `file://` path directly |
| Handoff shows a red error banner | the JSON island was edited by hand | `git checkout -- products/master-design/bidocean/design-web/project-detail/handoff.html` |
