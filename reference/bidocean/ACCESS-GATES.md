# bidocean — access gates, and why this product has no `sitemap.json`

Two things are recorded here. The first is salvaged information. The second is a trap that cost a
reverted commit on 2026-09-17, written down so the next person does not repeat it.

---

## 1 · Do not regenerate this product's sitemap yet

`reference/bidocean/` has `SITEMAP.md` and `bidocean-console.html` but **no `sitemap.json` and no
`sitemap.html`**, unlike every other product. That looks like a gap to fill by running
`sitemap.mjs --product bidocean`. **It is not. Running it loses data.**

Measured, then reverted:

```
before   pending 2 · captured  0 · approved 12
after    pending 0 · captured 12 · approved  0
```

Twelve pages were demoted from `approved`, and the two `pending` pages disappeared entirely.

**Why.** `sitemap.mjs` protects `capture_progress` with a monotonic rank — `approved` beats
`captured` beats `pending` — but it reads the previous state from `sitemap.json`. With no
`sitemap.json` there is nothing to merge from, so every row is rebuilt from `capture-meta.json`,
which is frozen at `"captured"` in all 137 files across the repo and never rewritten. The real
state lived in `SITEMAP.md`, and that is the one file `sitemap.mjs` regenerates wholesale without
ever reading it.

The two `pending` rows vanish for a different reason: `setup-password` and
`subscription-not-ready` have never been captured, so no `capture-meta.json` exists to rebuild
them from. They were in the old map because a human or the route table put them there.

**What has to happen first.** This is the `capture_progress` bug in `capture-live.mjs`, plus the
`sitemap.mjs` / `apply_route_table.py` row-schema conflict — both are written up in
`DESIGN-CAPTURE-v5-SPEC.md` (§A1.2 and §A2.3) in the agents workspace. Fix those, then rebuild
`sitemap.json` by seeding it from the table in `SITEMAP.md` rather than from the capture records.

Until then, **`SITEMAP.md` is bidocean's source of truth for capture progress.** Do not overwrite
it.

---

## 2 · Access gates & session states

Salvaged from the Confluence page *Sitemap BidOcean* (v3, 2026-07-16) before it was deleted. That
page duplicated the generated sitemap in every other respect, but this table is the one thing the
generator cannot produce: states a user can really land in, read out of the app's routing code.

**This is a work list, not a record.** Each row should end up in the relevant page's `states.json`
and then be captured. Delete this section once they are.

| Type | State | Trigger / route | Behaviour |
| --- | --- | --- | --- |
| Gate | Not authenticated | PrivateRoute | No `accessToken` → `/login` (dev) or IdP redirect (prod). |
| Gate | Temp password | `/account/setup-password` | `isTempPassword` forces every route here until a permanent password is set. |
| Gate | Subscription not ready | `/account/subscription-not-ready` | `subscriptionFlag !== 1` → blocked from `/main/*`. |
| State | Idle timeout | 10-minute inactivity poll | Forced-logout warning dialog. |
| State | Token expired | ErrorBoundary fallback | Forced-logout warning; re-auth required. |
| Redirect | Unknown path | `*` | Any unmatched route falls back to `/main/dashboard`. |

The first three are the `pending` pages above. The idle-timeout and token-expired states are
time-based: capturing them means holding a session open or tampering with a token, so both are
`manual` triggers in `states.json` terms.

## 3 · A scaffold correction worth keeping

From the same page: **`company-search`** was removed from an earlier folder scaffold because no
such screen exists in OneBid US, and **`onboarding`** was removed because it is not a page — it is
the two gate routes above. Do not let either reappear.

## What was deliberately not salvaged

The rest of that Confluence page — tier comparison, per-tier page inventory, folder structure,
wireframe status — was either superseded by the generated sitemap and console, or wrong: it used
the old `grande` / `tall` tier names and Model A paths (`BidOcean/Master-design/…`), neither of
which exists any more.
