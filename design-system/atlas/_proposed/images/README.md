# Images — proposed atlas photography (`images`)

**Status: PROPOSED (NET-NEW).** Photographs for LeadManager (atlas) that are not in the front-end yet (`frontendweb_react_tnlm/apps/*/src/assets/`). Supplied by the design owner. Promotion out of `_proposed/` is a separate follow-up, never part of a ticket PR.

## `img-construction` — the default news thumbnail

**Use:** the thumbnail of a news article or news card that has no image of its own (HBXPILM-F-384, "News for your pipeline" on Project and the post-login landing page). An article with its own image shows that image in the same box; this photo is only the fallback.

A construction site seen from above: an excavation with a piling rig and yellow machinery, a strip of road and pavement at the top left. 3 : 2, landscape. It is the right-hand part of the design owner's photo, cropped so it still reads as construction at thumbnail size. The full photo (city square, buses) read as a street scene once it was smaller than about 300 px.

| File | Size | Use |
| --- | --- | --- |
| `img-construction-240x160.avif` | 9 KB | **the news thumbnail**: 96 × 72 px, sharp on a 2× screen |
| `img-construction-240x160.webp` | 11 KB | fallback for the same |
| `img-construction-800x533.avif` | 63 KB | larger uses, up to 400 px wide on a 2× screen |
| `img-construction-800x533.webp` | 87 KB | fallback for the same |
| `img-construction-1600x1067.avif` | 167 KB | up to 800 px wide on a 2× screen |
| `img-construction-1600x1067.webp` | 253 KB | fallback for the same |

**The thumbnail is small on purpose.** It sits at the top left of the card, beside the article title, at 96 × 72 px (4 : 3, `cover`), so more news fits on screen. Previewed on the Project and landing masters at 1440 px: a card with this thumbnail is 358–366 px tall with the cards' current text, and 314–319 px once the publisher/date line and the "Related to a project in your pipeline" line are dropped (the design owner's call for F-384). The same card is 338–343 px with no image and about 570 px with a full-width 16 : 9 image. It is never shown as a full-width or banner image.

Encoded from the original (4896 × 3264 JPEG, 2.5 MB): crop box `2056,1109 – 4798,2937` (2742 × 1828), Lanczos resampling, AVIF q60 / q55 / q50 and WebP q75 / q65 / q60 (240 / 800 / 1600 px), metadata stripped. At these settings the files look the same as a lossless resize. Re-encode from the original. Never re-save one of these files.

```html
<div class="news-head">
  <picture class="news-thumb">
    <source type="image/avif" srcset="img-construction-240x160.avif">
    <img src="img-construction-240x160.webp" width="96" height="72" alt="" loading="lazy" decoding="async">
  </picture>
  <h3 class="news-title">…</h3>
</div>
```

`alt=""`: the photo stands in for a missing image and tells the reader nothing about the article.

## As a token — `asset-photo-construction-news-thumbnail-default-240x160`

The design-creation agent reads no image file (see `../seasonal-assets/README.md`), so the 240 px AVIF is also an atlas token. Its value is that file as a base64 data URI (`tokens.json` → `asset.photo.construction-news-thumbnail-default-240x160`). A token name is all the agent's composer sees, so the name says what the photo shows, what it is for and how big it is: `asset-photo-<subject>-<use>-<width>x<height>`. `asset.photo._note` tells the agent when and how to use it.

```css
.news-head  { display: flex; gap: var(--spacing-2); align-items: flex-start; }
.news-thumb { flex: none; width: calc(var(--spacing-4) * 3); aspect-ratio: 4 / 3; border-radius: var(--radius-base);
              background: var(--asset-photo-construction-news-thumbnail-default-240x160) center / cover no-repeat; }
```

Cost: the token block is inlined into every atlas master that carries `<style id="atlas-tokens">`, so each of those pages grows by ~12 KB.

The same sync touches every one of those masters, so a PR that changes this token is an in-flight PR for all of their pages, and an HDW run on any of them adopts its branch. Merge it promptly, and never push to its branch again once it has merged.

## Changing it

1. Re-encode from the original into the files here. Keep the file names.
2. Set `tokens.json` → `asset.photo.construction-news-thumbnail-default-240x160` to `url("data:image/avif;base64,<img-construction-240x160.avif, base64>")`.
3. `npm run build:tokens`, `npm run build:master-tokens`, then `npm run check`.
