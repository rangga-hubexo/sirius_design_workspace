# NLM-639 — state of play

**Read this first if you are picking up this ticket in a new session.**

Jira: https://bcisuite.atlassian.net/browse/NLM-639 (`[UIX-01]`, the design child of epic
[NLM-637](https://bcisuite.atlassian.net/browse/NLM-637))
Page: `bidocean/design-web/project-detail` · branch `sprint-08/NLM-637` · v1.0.0 → **1.1.0** (minor)

---

## Why the ticket key changed

The work was first drafted against **NLM-637**. NLM-637 is an **Epic**, not a page ticket — its
children are NLM-638 (`[00-MAIN]`) and **NLM-639 (`[UIX-01]`, the design task)**. NLM-639 owns the
page change and carries the detailed per-scenario specification, so the work is now keyed to it.

**The branch name is deliberately NOT `sprint-08/NLM-639`.** That name already exists on origin
carrying **PR #13**, an unrelated build of this same page. Pushing the mandated branch name would
overwrite someone else's PR. Recorded as a deviation in the handoff and in `ticket.json`.

---

## What is done

| Artefact | State |
|---|---|
| `products/master-design/.../project-detail/index.html` | 4 additional contact cards + 4 panel rows + 8 anchors, plus the `NLM-639 Contacts` demo toolbar group covering VIS-05 and VIS-06 |
| `.../handoff.html` | manifest 3.1, `kind: parts`, 8 parts, **`fe_mapping.target` filled on all 8**, `readiness.agent_ready: true` |
| `.../meta.json` | status `in-review`, v1.1.0, ticket NLM-639, `debt[]` carries the token rework |
| `sprints/sprint-08/NLM-639/` | sprint record + exact page copies + demo |
| `registry.json` | regenerated |

`npm run check` passes: registry 14 pages / 0 errors, handoff validator 67/67.

**Fix 2026-08-19 — panel/card parity.** `.cp-dual` was declared before `.cp-card`, so
`.cp-card{display:flex}` won on equal specificity and the dual-role **panel row was always visible**:
default state rendered 7 cards but 8 panel rows, and that row's *More Info* pointed at a hidden card.
The card side was unaffected (`.co-dual` sits on the `.contact-section` wrapper, declared after
`.co-card`). Raised to `.cp-card.cp-dual` in all three copies. Verified headless — cards == panel rows
in all three demo states (7/7 · 8/8 · 3/3), no orphan anchors, 0 JS errors.

**No PR has been opened. Nothing has been pushed. Nothing was merged.**

---

## Decisions that were made

**OPEN-2 (was blocking) — decided 2026-08-18: follow the Spec Refiner.**
Contact details keep their label and render `-` (NLM-637 Spec Refiner id-2, spelled out per-field in
NLM-639 row id-5). The three NLM-22 Overview rows keep hiding via `data-nullable` /
`toggleNullHiding()`. Two null conventions therefore coexist on this page **by decision**, recorded
in the handoff's `deviations[]`. The residual item — a page-wide alignment if review finds the mixed
result confusing — is non-blocking.

**Ticket key — record the work under NLM-639**, the UIX design task, not the epic.

**PR #13 — proceed here and flag it.** This branch was built by extending the complete master page;
PR #13 was not touched.

---

## The two coverage gaps are closed

Both are demonstrated through the `NLM-639 Contacts` group in the demo toolbar:

- **VIS-05** — *Dual role*: Northgate Construction Group renders as both **General Contractor** and
  **Construction Manager** — two cards and two panel rows, identical but for the role. No de-duplication.
- **VIS-06** — *No additional*: leaves exactly Owner + the two Solicitor cards. The panel still
  renders those three rows, with no empty state and no placeholder.

Both were rendered headless and checked on screen, not just validated.

---

## `fe_mapping.target` — filled

Sourced from the **Impact Analysis Report for NLM-637** (Confluence page `3623649312`), Code section.
All in `frontendweb_react_tnlm`:

| Parts | Target |
|---|---|
| part-1, 2, 3, 4, 8 | `TabContactCard` (`tab-contact-card.tsx`) |
| part-5 | `TabContacts` (`tab-contacts.tsx`) emits the anchor; `SidebarContactCard` resolves it |
| part-6 | `SidebarContacts` (`sidebar-contacts.tsx`) |
| part-7 | `SidebarContactCard` (`sidebar-contact-card.tsx`) |

---

## ⚠️ PR #13 is a regression on this page — OPEN-7

PR #13 (`sprint-08/NLM-639`) is an unrelated build of `project-detail` and is **still open**. It:

- cuts `index.html` from **982 lines to 384**;
- deletes the **Overview, Description, Notices, Bid Result and Pre-Bid** sections and the **tab bar**;
- deletes NLM-22's `toggleNullHiding()` / `data-nullable` behaviour and the demo state switcher;
- empties `meta.json` → `debt[]`, losing the recorded token debt;
- records `npm run check` as **skipped** in its own PR body.

It should be closed or reworked before anything merges. This ticket did not touch it.

---

## Decisions still owed by a human (all non-blocking)

| # | Decision | Owner |
|---|---|---|
| OPEN-1 | Added cards are titled by `design_discipline`; existing Owner/Solicitor cards keep their contact-type title, and added panel rows drop the `.cp-role` sub-line. Accept the mixed result, or align? | design owner |
| OPEN-2 | Decided — residual only: schedule a page-wide null-convention alignment if review asks. | design owner |
| OPEN-3 | Epic HBXPILM-E-257 cites mockups shared 2026-07-30 — the exact `captured_at` of `reference/bidocean/project`. Is that capture the artefact? | Faisal Murkadi |
| OPEN-4 | NLM-639 is titled `[Lite]` and its Scope Summary says Lite, but the epic and `meta.json` cover **Lite and Core**, and `reference/bidocean/project` is `core` only. No Lite pixel truth exists. | design owner |
| OPEN-5 | `.co-card` and `.cp-card` have byte-identical declarations. Consolidation deferred. | design owner |
| OPEN-6 | Three behaviours survive from NLM-611's Spec Refiner but are not mandated by NLM-637/639: alphabetical role order, matching panel order, and the `STATE-zip` address format. Confirm or drop. | tech delivery |
| OPEN-7 | PR #13 — close or rework. | tech delivery + design owner |

---

## Things easy to lose

- **The contact card is not governed by antares.** `.co-card` / `.cp-card` / `.av-circle` are
  page-local CSS. antares supplies no avatar and no contact card — its only avatar is
  `.topbar__avatar` (30px, grey, topbar-only), a different component. Do not substitute one.
- **Token values exist; the references do not.** Of the 35 page-local `:root` vars, 18 match an
  antares value exactly, 17 were rejected 2026-08-04 with per-var targets in
  `design-system/antares/_proposed/tokens.project-detail.json`, `--font` maps to `font.family.base`.
  35/35 have a home; what is missing is the wiring.
- **Do not rework tokens by value-matching.** `--r: 8px` matches both `spacing.1` and `radius.base`.
- **NLM-639 adds no new literal values and no new CSS classes** beyond the demo-state rules, so
  `token_delta` is legitimately `[]`.
- **The Spec Refiner block overrides the Product description** — it replaced three acceptance
  criteria. Read it explicitly.
- **Validator gap worth fixing:** `overview.map[]` is only checked for being an array, not for entry
  shape. String entries pass validation and render rows of `undefined`. Consider adding a case to
  `scripts/test-handoff-validator.mjs`.
- The capture at `reference/bidocean/project` is `verify-report.json.passed: false` — 3.079% against
  a 3% ceiling, caused by the live HubSpot chat iframe. Does not block BASE A.
- `captured_at` 2026-07-30 is newer than the pre-ticket `meta.updated_at` 2026-07-28, so the PR body
  owes a **drift warning**.

---

## To finish

1. Open the PR from `sprint-08/NLM-637`. Body owes: part-level change list, classification counts
   (REUSE 1 · EXTENSION 5 · NET-NEW 2), base used (BASE A, master), the drift warning, the branch-name
   deviation, the OPEN-2 decision, and the PR #13 regression.
2. Link it in Jira on **NLM-639**, and note the PR #13 collision on the epic.
3. Never merge.
