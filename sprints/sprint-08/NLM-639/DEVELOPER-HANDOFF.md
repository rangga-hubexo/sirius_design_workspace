# Developer handoff — project contacts, one card per role

**Jira:** [NLM-639](https://bcisuite.atlassian.net/browse/NLM-639) (UIX-01, task) ·
parent epic [NLM-637](https://bcisuite.atlassian.net/browse/NLM-637)
**Page:** `bidocean/design-web/project-detail` · route `/main/project/:projectId`
**Branch:** `sprint-08/NLM-637` · design v1.0.0 → **1.1.0**
**Repo:** https://github.com/hubexo/sirius_design_workspace/tree/sprint-08/NLM-637

> ⚠️ **Not ready to build yet.** `readiness.agent_ready` is `false`. Two things are outstanding —
> a blocking design decision (OPEN-2) and the unfilled FE component names. Read
> *What is not settled* below before you start. Everything else is specified.

---

## What to open

| File | What it is |
|---|---|
| [`handoff.html`](../../../products/master-design/bidocean/design-web/project-detail/handoff.html) | **The contract.** Manifest 3.1 island, 8 parts, each with spec / states / copy / relationships / fe_mapping. Open it in a browser — it renders as a sheet. |
| [`index.html`](../../../products/master-design/bidocean/design-web/project-detail/index.html) | The design itself. Visual acceptance reference — screenshot and compare. Its DOM is illustration, not implementation. |
| [`meta.json`](../../../products/master-design/bidocean/design-web/project-detail/meta.json) | Version, status, tiers, route, debt. |
| `demo/index-highlight.html` | Same page with a toggle that outlines exactly what this ticket added. |

Clone and open locally:

```bash
git clone git@github.com:hubexo/sirius_design_workspace.git
cd sirius_design_workspace
git checkout sprint-08/NLM-637
open products/master-design/bidocean/design-web/project-detail/handoff.html
```

---

## What the change is, in one paragraph

The project page authored three contact cards for a fixed Owner/Solicitor set. It now renders one
card per contact the endpoint returns, and the right-hand Contacts panel lists every role in the
same order, with each **More Info** anchoring to its card. The card design is **reused unchanged** —
this ticket adds cards, it does not redesign them. No new CSS classes and no new design tokens.

## The 8 parts

| # | Part | Class | What you build |
|---|---|---|---|
| 1 | Contact card | EXTENSION | Repeat the existing card per contact. Never de-duplicate: one company holding two roles yields two cards. |
| 2 | Contact avatar chip | REUSE | Unchanged. Initials from `contact_name`. |
| 3 | Company Role line | EXTENSION | Carries `design_discipline`. Blank → the literal string `Undefined`; the line stays. |
| 4 | Contact detail footer | EXTENSION | Phone + email. Missing value → `-`, row retained. **See OPEN-2.** |
| 5 | Contact card anchor | NET-NEW | Stable id per card so More Info can jump. Duplicated roles need a positional suffix — two cards must never share an id. |
| 6 | Contacts summary panel | EXTENSION | Lists every role, same order as the cards. Still renders when there are no additional contacts. |
| 7 | Contacts panel row | EXTENSION | Role, company, More Info → anchor from part 5. |
| 8 | Undefined role fallback | NET-NEW | Blank role: card title, role line and panel row all read `Undefined`. Nothing is dropped. |

## Data

`GET /api/v1/posting/{ebiddoc_number}/additional_contacts/`

| Card field | Endpoint field |
|---|---|
| card title, Company Role value | `design_discipline` (blank → `Undefined`) |
| company name | `company_name` |
| address line | `address` / `address1` / `address2`, `city`, `state`, `zip` |
| contact person + avatar initials | `contact_name` |
| phone · email | `phone_number` · `email_address` |

`fax`, `website`, `county`, `country` are returned but not shown. Membership scoping is **not** built
here — NLM-637 Spec Refiner id-1 closed that question; the page shows what the endpoint returns.

---

## What is not settled

### OPEN-2 — blocking

The page already ships a null convention from **NLM-22**: rows marked `data-nullable="true"` are
**hidden entirely** by `toggleNullHiding()` (live on 3 Overview rows today). NLM-637 Spec Refiner
id-2 mandates the opposite for contact details: **keep the label, render `-`**.

Two contradictory conventions on one page. Someone has to choose before this is built.

Compounding it: **the card footer has no text label.** It is icon + value. NLM-639's description says
*"the phone label remains visible… followed by a dash"* and even mentions an *address label*, but
neither exists in the current design. The design as delivered treats the icon as the label and
renders `📞 -`. If a text label is wanted, that is a card redesign, which NLM-637's Scope boundary
puts out of scope.

### fe_mapping.target is empty on all 8 parts

The FE component names were never supplied to design. Source them from the NLM-639 / NLM-637 Impact
Analysis Report or from code-connect, and fill them in. Until then the handoff cannot be marked
agent-ready — the validator enforces it.

### OPEN-6 — three behaviours with no written basis

Built to NLM-611's Spec Refiner, which NLM-637 does not carry. They are in the markup but are no
longer ticket-mandated. Nothing contradicts them; they just need confirming or dropping:

1. Extra cards ordered alphabetically by role, after Owner and Solicitor
2. The Contacts panel listing roles in the same order as the cards
3. The `street, city, STATE-zip` address format (`1409 Coliseum Blvd, Montgomery, AL-36110`) — note
   the three pre-existing cards use `STATE zip` with a space, so the page is currently inconsistent

### Every acceptance criterion is drawn — use the toolbar

`index.html` carries a demo toolbar along the bottom. The **NLM-639 CONTACTS** group switches the
three states you need to build against:

| Toggle | State |
|---|---|
| **All roles** | The full set — 5 added cards and 5 added panel rows alongside Owner and Solicitor |
| **Dual role** | `VIS-05` — Northgate Construction Group holds both *Construction Manager* and *General Contractor*, so it appears twice, no de-duplication, with distinct anchor ids |
| **No additional** | `VIS-06` — only Owner and Solicitor; the panel still renders with those two rows |

The added markup is marked semantically, which is the fastest way to see the diff:

- `.co-added` on each added contact card · `.co-dual` on the dual-role one
- `.cp-added` on each added panel row · `.cp-dual` on the dual-role one

These classes are structural markers for the design, not styling hooks — do not carry them into
production CSS.

---

## Three places the design and NLM-639's description disagree

Raise these rather than guessing.

**1 · Card layout.** NLM-639 says cards are *"arranged in a horizontal grid or flex row, wrapping to
additional rows"*. The existing Owner/Solicitor cards are **full-width and stacked vertically**, and
the same description also says card dimensions must *"match the existing Owner and Solicitor card
dimensions precisely"*. Those two sentences cannot both hold. The design follows the existing
stacked pattern, because Scope boundary says the card design is reused unchanged.

**2 · Tier.** NLM-639 scopes to **Lite**. This page is registered for **lite + core**, and the only
production capture (`reference/bidocean/project`) is **core**. There is no Lite pixel truth for this
page — tracked as OPEN-4.

**3 · Highlight on jump.** NLM-639 says the target card *"may briefly highlight or pulse"*. Not
designed; it is optional in the description (*may*). Skip it unless someone asks.

---

## Design system notes that will save you time

- **The contact card is not a design-system component.** `.co-card` / `.cp-card` / `.av-circle` are
  page-local CSS on project-detail. antares supplies **no** contact card and **no** avatar — its only
  avatar is `.topbar__avatar`, a different component. Do not substitute an antares component.
- `.co-card` (main column) and `.cp-card` (right panel) have **byte-identical declarations**. Two
  names, one component. Consolidation was deliberately deferred (OPEN-5).
- **Known token debt, inherited not created.** The page defines 35 vars in `:root` and references
  nothing from antares. This ticket adds no new literal values and no new classes, but it does
  replicate the hardcoded avatar fills onto every added card. Recorded in `meta.json` → `debt[]`.
  A separate rework ticket is owed.

---

## Definition of done for this handoff

1. OPEN-2 decided and applied to part 4.
2. `fe_mapping.target` filled on all 8 parts.
3. `readiness.agent_ready` flipped to `true` — only when 1 and 2 are done and no blocking open remains.
4. `npm run check` green: registry 0 errors, handoff validator 67/67.
