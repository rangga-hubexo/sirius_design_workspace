# Seasonal assets — proposed atlas artwork (`seasonal-assets`)

**Status: PROPOSED (NET-NEW).** Artwork for **HBXPILM-F-379 – Scheduled themes for several occasions (Phase 2)**: Christmas, Lunar New Year, Thanksgiving. Drawn by the design owner (handoff of 2026-11-30); the splash frames are the held frame of her splash animations.

## Why these are tokens

The design-creation agent reads no image file — not from this repo, not from the front-end repo, not from a ticket attachment on a strategic HDW run. It does inline `design-system/atlas/build/tokens.css` into every page it builds, and it gives its composer every token name. So each file here is also an atlas token, `asset-occasion-artwork-<file name>`, whose value is the file as a data URI. **The files in this folder are the source; `tokens.json` → `asset.occasion-artwork` mirrors them.**

A token name is all the composer sees, so the name says what the artwork is for and how big to show it:

`asset-occasion-artwork-<occasion>-for-<regions>-<surface>-<width>x<height>`

The prefix repeats the ticket's own words ("the occasion artwork comes from Maureen") so the design-creation agent recognises these tokens as that artwork.

The regions are the ones that occasion is scheduled for — Christmas: Nordics, UKI, CE, NA · Lunar New Year: APAC · Thanksgiving: NA. A region with no occasion shows the default look. NA has two occasions back to back.

**A name without `-for-<regions>` is not tied to a region.** `christmas-dashboard-snowfall-tile-720x720` is used by HBXPILM-F-380 (Christmas, Phase 1, shown to LeadManager ANZ by a flag) and can serve any Christmas region; the flag, not the token name, decides who sees it. It is a tile, not a frame: it repeats at 720 × 720 px so the flakes keep their size on any screen. Each flake is drawn twice, one tile height apart, inside a group that falls exactly one tile height per loop, so the loop and the tile seams are invisible; flakes keep clear of the left and right edges so none is cut at a side seam.

| Surface | Token (occasion part: `christmas-for-nordics-uki-ce-na`, `lunar-new-year-for-apac`, `thanksgiving-for-na`) | Motion |
| --- | --- | --- |
| Splash | `asset-occasion-artwork-<occasion part>-splash-1920x1080` — the centre is left empty for the LeadManager logo | loops: lanterns and ornaments sway, the plum branch stirs, snow, petals and leaves fall |
| Greeting card icon | `asset-occasion-artwork-<occasion part>-greeting-icon-48x48` | appears once on load; the lantern then sways |
| Greeting card particles | `asset-occasion-artwork-<occasion part>-greeting-particles-300x80` | falls on a loop |
| Sidebar badge | `asset-occasion-artwork-christmas-for-nordics-uki-ce-na-sidebar-active-item-badge-14x17` · `…lunar-new-year-for-apac-sidebar-active-item-badge-20x21` · `…thanksgiving-for-na-sidebar-active-item-badge-22x17` | appears once on load |
| Dashboard snowfall (Christmas, any region) | `asset-occasion-artwork-christmas-dashboard-snowfall-tile-720x720` — a seamless tile of round flakes and six-armed snowflakes in the Christmas artwork's cyan and grey, for the Christmas look of Dashboard and Dashboard Lite (HBXPILM-F-380). Show it on one `aria-hidden`, `pointer-events: none` layer over the dashboard content area only: `background: var(--asset-occasion-artwork-christmas-dashboard-snowfall-tile-720x720) 0 0 / 720px 720px repeat` | loops: flakes fall 720 px in 8–14 s, sway sideways, snowflakes turn; seamless across tiles |
| Logo | `asset-brand-leadmanager-logo-40x40` (the Phase 1 LeadManager logo, not seasonal) | still |
| Logo with tagline | `asset-brand-leadmanager-logo-with-tagline-200x45` (star + LeadManager + "A Hubexo Product", same artwork as `_shared/media/logo-lead-manager-hubexo-text.svg`) | still |
| Logo with tagline, animated | `asset-brand-leadmanager-logo-with-tagline-animated-1920x1080` (the Splash screen's logo animation, framed exactly like the splash video: 16:9 canvas, logo 79 % of the width, same place) | the star spins in, LeadManager writes in letter by letter, the tagline fades in; 3 s loop, still after 1.5 s |

**There is one animated logo token, and it is framed like the video on purpose.** Local design-creation runs given a tight 200×45 animated token put it in `#nlm-login-loading` (40 % of the width) and the logo came out 27 % bigger than the video's, because the video leaves a margin round the logo. At 16:9 in the same box this token is the same size and position as the video. The tight `leadmanager-logo-with-tagline-animated-200x45.svg` stays here as the source of the WebP files, not as a token.

The animated logo is redrawn from the real logo paths, timed frame by frame against the production splash video (`hubexo_leadmanager_splashscreen_1.webm`, 3.03 s loop). It is not the video itself: an image token cannot carry a video, and a frame-true animated WebP of it weighs 440–630 KB, which every atlas page would carry inside its token block. The video stays in the `splash-screen` master, which the front-end ships.

**Logo files for the front-end and for decks** (not tokens — the agent reads none of them). Transparent background; the wordmark is dark ink, so use them on a light surface.

| File | Size | Use |
| --- | --- | --- |
| `leadmanager-logo-with-tagline-200x45.png` · `-400x90.png` · `-800x180.png` | 4 · 9 · 19 KB | still logo at 1×, 2×, 4× |
| `leadmanager-logo-with-tagline-animated-400x90.webp` | 224 KB | animated logo up to 200 px wide (2×) |
| `leadmanager-logo-with-tagline-animated-800x180.webp` | 466 KB | animated logo up to 400 px wide (2×), e.g. the splash |

The PNGs are rendered from `leadmanager-logo-with-tagline-200x45.svg`, the WebPs frame by frame (30 fps, 3 s loop) from `leadmanager-logo-with-tagline-animated-200x45.svg`. Change the SVG, then render them again; never edit a PNG or WebP by hand.

**Motion is inside the artwork.** A page that shows a token gets its animation with it; the page needs no `@keyframes` of its own, and `prefers-reduced-motion` stops it. The splash loops gently around an empty, still centre for the Phase 1 logo; the handoff's full 5-second splash sequence (`splash/source/*.jsx`) remains a front-end job.

## Using one

```css
.badge { width: 14px; height: 17px; background: var(--asset-occasion-artwork-christmas-for-nordics-uki-ce-na-sidebar-active-item-badge-14x17) center / contain no-repeat; }
.splash { aspect-ratio: 16 / 9; background: var(--asset-occasion-artwork-christmas-for-nordics-uki-ce-na-splash-1920x1080) center / cover no-repeat; }
```

## Asking the agent for it

HDW does not accept an empty rework, and the ticket context alone says the artwork "comes from Maureen" without saying it exists, so the agent may stop and ask for it. Send this rework — plain words, nothing technical; it was tested locally against the real design-creation pipeline (2026-11-30): two pages — Splash screen (new) and Dashboard (on its master) — seven frames each, the artwork and its motion, the banner below the search bar, nothing blocking:

```text
Maureen's occasion artwork is ready in the design system: Christmas for Nordics, UKI, CE and NA, Lunar New Year for APAC, and Thanksgiving for NA. The impacted pages are: Splash screen, Dashboard. On the Dashboard, put the greeting banner directly below the search bar, and the seasonal badge on the active side menu item. Show one frame per occasion and region on each page. Keep the logo as it is, let the splash artwork fill the whole splash, and leave review notes out of the page.
```

Name pages plainly ("Splash screen", not "Splash screen (new page)": the agent matched that to the login page). Do not paste token names, sizes, CSS or state lists into a rework: the agent reads a rework as TOP PRIORITY over the ticket, and a long technical one made it lose the ticket's impacted pages (the page came out named after the brief's heading). For later changes, use a refine and say only what should change.

## Changing an asset

1. Edit or replace the `.svg` here. Keep the file name: it is the token name.
2. Set the token in `design-system/atlas/tokens.json` → `asset.occasion-artwork.<file name>` to `url("data:image/svg+xml,<the file, percent-encoded>")`.
3. `npm run build:tokens`, `npm run build:master-tokens`, then `npm run check`.

The front-end can ship these same files: they are plain SVG with the animation in a `<style>` block, no script.

## Not atlas

Colours in the artwork are not atlas tokens (`#FF1A1A #9CF5F5 #CFCFCF #D6D6D6 #D9A441 #FFB8B8 #EC8A3B #F1BF68`); a page that uses them records a `deviations[]` entry. Image tokens are not transcribed from the front-end theme either. Both are accepted for this ticket; remove the `asset` block from `tokens.json` once the agent can read design-system artwork directly.

Still open with Product: the occasion-by-region matrix and dates, the greeting wording, and three points where the handoff and the ticket disagree (motion, a close button on the greeting card, greeting card on the Dashboard only).
