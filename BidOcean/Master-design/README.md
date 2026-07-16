# BidOcean (OneBid US) — Master Design

Design folders mirror the **real app routes**, verified against
`hubexo/frontendweb_react_tnlm` → `apps/onebid/src/routes/routes.us.tsx`.
Folders are grouped by subscription tier. See the interactive sitemap
(`../sitemap.html`) and wireframes (`../wireframes.html`) for detail; the
Confluence page **Sitemap BidOcean** carries the same information.

## Folder → route map

| Folder | Route | Tier | Notes |
|---|---|---|---|
| `_auth/login` | `/login` | public | Dev login; prod redirects to IdP (SSO/OIDC) |
| `_auth/forgot-password` | `/account/forgot-password` | public | |
| `_auth/new-password` | `/account/new-password` | public | |
| `_gates/setup-password` | `/account/setup-password` | gate | Forced when `isTempPassword` |
| `_gates/subscription-not-ready` | `/account/subscription-not-ready` | gate | Forced when `subscriptionFlag !== 1` |
| `grande/dashboard` | `/main/dashboard` | Grande | Personalized bid feed (sidebar #1) |
| `grande/search` | `/main/search` | Grande | Project Search (sidebar #2) |
| `grande/project-detail` | `/main/project/:projectId` | Grande + Tall | **Has mockup:** `master-project detail-v2.html`. 8 tabs |
| `grande/project-tracker` | `/main/project-pipeline` | Grande | Kanban; package `project_pipeline_page` (sidebar #3) |
| `grande/my-alerts` | `/main/notification` | Grande + Tall | Alerts feed |
| `grande/settings` | `/main/setting` | Grande + Tall | Tabbed hub |
| `grande/settings/preferences` | `/main/preference` | Grande + Tall | |
| `grande/settings/change-password` | `/main/change-password` | Grande + Tall | |
| `grande/settings/change-email` | `/main/change-email` | Grande + Tall | |
| `tall/dashboard-my-alerts` | `/main/dashboard` | Tall | On Tall, `/main/dashboard` renders My Alerts |

## Tiers

- **Grande (full):** sidebar = Dashboard · Project Search · Project Tracker.
- **Tall (lite):** sidebar = 1 item; `/main/dashboard` shows My Alerts. No search / tracker.
- Screens tagged *Grande + Tall* are shared (design once); Tall only overrides the dashboard.
- `venti` tier is typed in code but resolves to no routes today.

## Removed from the earlier scaffold

- `company-search` — no such screen in OneBid US.
- `onboarding` — not a page; replaced by the auth **gates** in `_gates/`.
