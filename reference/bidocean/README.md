# reference/bidocean — the capture layer

Production ground-truth for OneBid (BidOcean). **Read-only.** A page's clean `index.html` is promoted *from* here into `products/master-design/bidocean/design-web/<page>/` as its first master (`v1.0.0`); from then on design-creation edits the **master**, never the reference. The master is allowed to diverge — this folder preserves what production actually looked like, for re-capture and drift comparison.

## Per-page captures (owned by the design-capture-agent)

```
reference/bidocean/<page>[-<state>]/
├── baseline.html        1:1 production markup
├── screenshot.png
├── capture-meta.json    URL, viewport, capture date, capture progress
├── tokens.json          values extracted from the live page
└── assets/
```

Tier- or state-specific captures suffix the folder: `project-detail-lite`, `dashboard-scrolled`.

Capture progress has its **own** lifecycle — `pending → captured → approved` — tracked in `capture-meta.json`. It is *not* the design-page status enum (`draft → in-review → approved`, + `archived`) that lives in a page's `meta.json`.

No captures exist yet; the browser-automation that writes them lives in the agents workspace (`sirius_spec_sprint_agent`), not in this repo.

## Hand-authored planning artifacts

These two are **not** capture output — they were authored by hand and moved here because they describe the product's route surface rather than any single page:

| File | What it is |
| --- | --- |
| [sitemap.html](sitemap.html) | Portal sitemap — every route, its tier, and the page folder that owns it. Verified against `hubexo/frontendweb_react_tnlm` → `apps/onebid/src/routes/routes.us.tsx`. The Confluence page *Sitemap BidOcean* carries the same information. |
| [wireframes.html](wireframes.html) | Low-fidelity wireframes — layout, hierarchy and states only. Every frame maps 1:1 to a route in the sitemap. |

Routes are also machine-readable in `registry.json` (`pages[].route`) and in each page's `meta.json`. Tier mapping (`core`↔`grande`, `lite`↔`tall`) lives in `products/master-design/bidocean/product.json` → `tierMap`.
