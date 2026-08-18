# NLM-637 — state of play

**Read this first if you are picking up NLM-637 in a new session.**

Jira: https://bcisuite.atlassian.net/browse/NLM-637
Page: `bidocean/design-web/project-detail` · branch `sprint-08/NLM-637` · v1.0.0 → **1.1.0** (minor)

---

## What is already done

The ticket work is **written and committed on this branch**. It was produced in a pre-flight
session as a simulation, then promoted here — it was NOT produced by an autonomous
design-creation run. Treat it as a prepared draft, not as a finished agent output.

| Artefact | State |
|---|---|
| `products/master-design/bidocean/design-web/project-detail/index.html` | 4 additional contact cards + 4 panel rows + 7 anchors (+6,746 chars vs v1.0.0) |
| `.../handoff.html` | **manifest 3.1**, `kind: parts`, 8 parts — migrated from the pre-3.1 `meta`/`anatomy`/`variants` shape |
| `.../meta.json` | status `in-review`, v1.1.0, ticket NLM-637, debt[] carries the token rework |
| `sprints/sprint-08/NLM-637/ticket.json` | sprint record, agrees with the island |
| `registry.json` | regenerated (`npm run build:registry`) — 14 pages, 0 errors |

`npm run check` passes: registry 0 errors, handoff validator 67/67.

**No PR has been opened.** Nothing has been pushed. Nothing was merged.

---

## Why it is not agent_ready

`readiness.agent_ready: false` in the handoff island. Two independent reasons, both real:

1. **OPEN-2 is blocking.** Two contradictory null conventions would coexist on this one page:
   - `project-detail` already ships a null pattern from NLM-22 — rows marked
     `data-nullable="true"` are **hidden entirely** by `toggleNullHiding()` ([index.html] ~line 416),
     live on 3 Overview rows today.
   - NLM-637's **Spec Refiner id-5** mandates the opposite for contact details: **keep the label,
     render `-`**.
   - The card footer also has no text label today, only a phone/mail icon, so
     *"keeps that detail's label"* has no referent. The current draft treats the icon as the label.

   This needs a human decision before build. It is not something to resolve by guessing.

2. **`fe_mapping.target` is unfilled on all 8 parts.** The FE component names were never supplied
   to design. Source them from the NLM-637 Impact Analysis Report (Confluence) or from
   code-connect. Recorded in `readiness.unfilled_slots`.

The validator enforces both: `agent_ready` cannot be true with an unfilled `fe_mapping.target`,
nor while a blocking `open[]` item exists.

---

## Decisions still owed by a human

| # | Decision | Owner |
|---|---|---|
| OPEN-1 | Added cards are titled by `design_discipline`; the existing Owner/Solicitor cards keep their contact-type title, and added panel rows drop the `.cp-role` sub-line. Accept the mixed result, or align? | design owner |
| **OPEN-2** | **Blocking.** Null convention — follow Spec Refiner (`-`) and accept two patterns on one page, or align with NLM-22 (hide) and push back to Tech Delivery? | tech delivery + design owner |
| OPEN-3 | NLM-637 says no design artefact is linked, but parent epic HBXPILM-E-257 cites mockups shared **2026-07-30** — the exact `captured_at` of `reference/bidocean/project`. Is that capture the artefact? | Faisal Murkadi |
| OPEN-4 | Ticket covers Lite **and** Core, but `reference/bidocean/project` is `tier: core` only. No Lite pixel truth exists. | design owner |
| OPEN-5 | `.co-card` and `.cp-card` have byte-identical declarations. Consolidation deferred — out of scope for a ticket that adds cards without redesigning them. | design owner |

---

## Coverage gaps in the current draft

- **VIS-05 (Scenario 4)** — one company holding two roles → two cards, no de-duplication.
  Specified in the handoff, **not yet shown** in `index.html`.
- **VIS-06 (Scenario 5)** — a project with no additional contacts.
  Specified, **not yet shown**. The page already has a demo state-switcher toolbar
  (NLM-22 / NLM-347 states); adding a toggle there is the tidiest way to demo this.

---

## Things discovered along the way that are easy to lose

- **The contact card is not governed by antares.** `.co-card` / `.cp-card` / `.av-circle` are
  page-local CSS on project-detail. antares supplies **no** avatar and **no** contact card — its
  only avatar is `.topbar__avatar` (30px, grey, topbar-only), a different component. Do not
  substitute an antares component.
- **Token values exist; the references do not.** Of the 35 page-local `:root` vars: 18 match an
  antares value exactly and only need rewiring, 17 were rejected on 2026-08-04 (each carries its
  own rework target in `design-system/antares/_proposed/tokens.project-detail.json`), and
  `--font` maps to `font.family.base`. Effectively **35/35 have a home in antares**.
- **Do not rework tokens by value-matching.** `--r: 8px` matches both `spacing.1` and
  `radius.base`. The semantic group has to be judged by hand.
- **`radius.full` (50%) exists** and antares documents it as *"the circle used by avatars"* — the
  right target for `.av-circle{border-radius:100px}`. `--font-av` (DM Sans) → `font.family.base`.
- **NLM-637 adds no new literal values and no new CSS classes.** The 5 inline avatar hexes all
  resolve to existing antares tokens. `token_delta` is legitimately `[]`.
- **The Spec Refiner block overrides the Product description.** It replaces three acceptance
  criteria (blank role, missing detail, membership scoping). An earlier agent run missed it and
  had to be corrected in the ticket comments — read it explicitly.
- **Validator gap worth fixing:** `overview.map[]` is only checked for *being an array*, not for
  entry shape. An island with string entries passes validation and renders 8 rows of `undefined`.
  `parts[]` has shape checks; `overview.map[]` does not. Consider adding a case to
  `scripts/test-handoff-validator.mjs`.
- The capture at `reference/bidocean/project` is `verify-report.json.passed: false` —
  pixel-delta 3.079% against a 3% ceiling. The cause is the live HubSpot chat iframe that cannot
  load offline; PR #11 on another branch removes the same widget from the dashboard capture. This
  does not block BASE A.
- Capture `captured_at` 2026-07-30 is newer than the pre-ticket `meta.updated_at` 2026-07-28, so
  the PR body owes a **drift warning**.

---

## To finish the ticket

1. Get a decision on **OPEN-2**; apply it to part-4 in the handoff and to `.co-item` in `index.html`.
2. Fill `fe_mapping.target` on all 8 parts from the Impact Analysis Report or code-connect.
3. Add the VIS-05 and VIS-06 states so the acceptance criteria are all demonstrable.
4. Flip `readiness.agent_ready` to `true` **only** once 1 and 2 are done and no blocking `open[]`
   remains.
5. `npm run check` must stay green.
6. Open the PR — draft while anything above is unresolved. Body owes: part-level change list,
   classification counts (REUSE 1 · EXTENSION 5 · NET-NEW 2), base used (BASE A, master), the
   drift warning, and the self-check. Link it in Jira.
7. Never merge.
