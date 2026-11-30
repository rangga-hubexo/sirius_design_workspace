# Seasonal assets — proposed atlas artwork (`seasonal-assets`)

**Status: PROPOSED (NET-NEW).** Artwork for **HBXPILM-F-379 – Scheduled themes for several occasions (Phase 2)**: Christmas, Lunar New Year, Thanksgiving. Drawn by the design owner (handoff of 2026-11-30); the splash frames are the held frame of her splash animations.

## Why these are tokens

The design-creation agent reads no image file — not from this repo, not from the front-end repo, not from a ticket attachment on a strategic HDW run. It does inline `design-system/atlas/build/tokens.css` into every page it builds, and it gives its composer every token name. So each file here is also an atlas token, `asset-seasonal-<file name>`, whose value is the file as a data URI. **The files in this folder are the source; `tokens.json` → `asset.seasonal` mirrors them.**

A token name is all the composer sees, so the name says what the artwork is for and how big to show it:

`asset-seasonal-<surface>-<occasion>-<width>x<height>`

| Surface | Token (× `christmas`, `lunar-new-year`, `thanksgiving`) | Motion |
| --- | --- | --- |
| Splash | `asset-seasonal-splash-<occasion>-1920x1080` | still |
| Greeting card icon | `asset-seasonal-greeting-icon-<occasion>-48x48` | appears once on load; the lantern then sways |
| Greeting card particles | `asset-seasonal-greeting-particles-<occasion>-300x80` | falls on a loop |
| Sidebar badge | `asset-seasonal-sidebar-badge-christmas-14x17` · `-lunar-new-year-20x21` · `-thanksgiving-22x17` | appears once on load |
| Logo | `asset-seasonal-logo-star-40x40` | still |

**Motion is inside the artwork.** A page that shows a token gets its animation with it; the page needs no `@keyframes` of its own, and `prefers-reduced-motion` stops it. The splash is a still: the 5-second splash animation is a front-end job (see the handoff's `splash/source/*.jsx`).

## Using one

```css
.badge { width: 14px; height: 17px; background: var(--asset-seasonal-sidebar-badge-christmas-14x17) center / contain no-repeat; }
.splash { aspect-ratio: 16 / 9; background: var(--asset-seasonal-splash-christmas-1920x1080) center / cover no-repeat; }
```

## Asking the agent for it (HDW rework or refine)

Paste this; it is all the agent needs beyond the ticket:

```text
Seasonal artwork is in atlas tokens named asset-seasonal-<surface>-<occasion>-<width>x<height>.
Use them exactly as `background: var(--<token>) center / contain no-repeat` on an element of the
size in the token name (splash: `center / cover`). Never draw artwork and never add animation CSS:
the motion is inside the tokens.

States, named exactly: default, christmas-nordics, christmas-uki, christmas-ce, christmas-na,
lunar-new-year-apac, thanksgiving-na. The four Christmas states use the same artwork.

Splash: `aspect-ratio:16/9; width:100%; max-width:720px` in every state, covered by the state's
splash token. Christmas shows no separate logo (the artwork contains it); the others show
asset-seasonal-logo-star-40x40 centred at 96x96.
Sidebar: a badge on the active nav item, `position:absolute; right:-4px; top:-6px`, the state's
sidebar-badge token. Nothing next to the logo.
Greeting card: white card, 8px radius, `position:relative; overflow:hidden`; a 48x48 tile
(`var(--color-grey-ghost-white)`, 8px radius) showing the state's greeting-icon token; a title
and a body line; behind them, a 300x80 layer `position:absolute; top:0; right:56px` showing the
state's greeting-particles token. No close button.
Copy — Christmas: "Merry Christmas from the LeadManager team" / "Wishing you a restful break and a
strong start to the new year." Lunar New Year: "Happy Lunar New Year" / "Wishing you a prosperous
Year of the Goat." Thanksgiving: "Happy Thanksgiving" / "Thank you for building with us this year."
Default: greeting "Good morning, Wesly", no icon, no particles, no badge, plain white splash with
the logo star.
The page shows only the splash, the greeting card and the sidebar; requirement notes go in the
handoff. The ticket says "no new animation": the badge, icon and particle motion is the design
owner's decision — record it as a deviation, not as a blocking question.
```

**Refine, don't rework, once a good version exists.** A refine edits the delivered page and leaves the artwork alone; a rework rebuilds the page from nothing.

## Changing an asset

1. Edit or replace the `.svg` here. Keep the file name: it is the token name.
2. Set the token in `design-system/atlas/tokens.json` → `asset.seasonal.<file name>` to `url("data:image/svg+xml,<the file, percent-encoded>")`.
3. `npm run build:tokens`, then `npm run check`.

The front-end can ship these same files: they are plain SVG with the animation in a `<style>` block, no script.

## Not atlas

Colours in the artwork are not atlas tokens (`#FF1A1A #9CF5F5 #CFCFCF #D6D6D6 #D9A441 #FFB8B8 #EC8A3B #F1BF68`); a page that uses them records a `deviations[]` entry. Image tokens are not transcribed from the front-end theme either. Both are accepted for this ticket; remove the `asset` block from `tokens.json` once the agent can read design-system artwork directly.

Still open with Product: the occasion-by-region matrix and dates, the greeting wording, and three points where the handoff and the ticket disagree (motion, a close button on the greeting card, greeting card on the Dashboard only).
