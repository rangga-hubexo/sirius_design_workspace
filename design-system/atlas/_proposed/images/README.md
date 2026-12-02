# Images — proposed atlas photography (`images`)

**Status: PROPOSED (NET-NEW).** Photographs for LeadManager (atlas) that are not in the front-end yet (`frontendweb_react_tnlm/apps/*/src/assets/`). Supplied by the design owner. Promotion out of `_proposed/` is a separate follow-up, never part of a ticket PR.

## `img-construction` — the default news card image

**Use:** the image of a news card whose article has no image of its own (HBXPILM-F-384, "News for your pipeline" / "News for your projects"). An article with its own image shows that image in the same place; this photo is only the fallback.

**Where it goes:** an image strip across the top of the card, the card's full width, 96 px tall, the card's text below it. That is the design owner's reference layout for the news cards ("Dashboard with News", layout "Cards", Dec 2026), where the strip is a grey placeholder with an image icon. This photo replaces the placeholder. At a 1440 px viewport the reference card is 425 px wide, so the strip is 425 × 96 px.

Earlier tries, all superseded by that reference: a full-width 16 : 9 image (cards about 570 px tall), then a thumbnail beside the headline at 96 × 72, 160 × 120, and 160 px wide by three headline lines.

| File | Size | Use |
| --- | --- | --- |
| `img-construction-880x200.avif` | 24 KB | **the news card strip**: sharp up to 440 px wide on a 2× screen |
| `img-construction-880x200.webp` | 31 KB | fallback for the same |
| `img-construction-800x533.avif` | 63 KB | other uses, 3 : 2, up to 400 px wide on a 2× screen |
| `img-construction-800x533.webp` | 87 KB | fallback for the same |
| `img-construction-1600x1067.avif` | 167 KB | other uses, 3 : 2, up to 800 px wide on a 2× screen |
| `img-construction-1600x1067.webp` | 253 KB | fallback for the same |

The strip shows the yellow piling rig and machinery beside a concrete wall, the part of the photo that reads as construction in a short, wide crop. `cover` keeps the rig in view on a narrow card (260 px) and a wide one.

Encoded from the original (4896 × 3264 JPEG, 2.5 MB) with Lanczos resampling, metadata stripped:
- the strip, 4.4 : 1: crop box `2154,2439 – 4896,3062` (2742 × 623), AVIF q55, WebP q70;
- 800 and 1600, 3 : 2: crop box `2056,1109 – 4798,2937` (2742 × 1828), AVIF q55 / q50, WebP q65 / q60.

At these settings the files look the same as a lossless resize. Re-encode from the original. Never re-save one of these files.

```html
<article class="news-card">              <!-- overflow: hidden; border-radius as the card -->
  <picture class="news-card-image">
    <source type="image/avif" srcset="img-construction-880x200.avif">
    <img src="img-construction-880x200.webp" alt="" loading="lazy" decoding="async">
  </picture>
  <div class="news-card-body">…</div>
</article>
```

`.news-card-image img { display: block; width: 100%; height: 96px; object-fit: cover; }`. `alt=""`: the photo stands in for a missing image and tells the reader nothing about the article.

## As a token — `asset-photo-construction-news-card-image-default-880x200`

The design-creation agent reads no image file (see `../seasonal-assets/README.md`), so the strip is also an atlas token. Its value is the 880 × 200 AVIF as a base64 data URI (`tokens.json` → `asset.photo.construction-news-card-image-default-880x200`). A token name is all the agent's composer sees, so the name says what the photo shows, what it is for and how big it is: `asset-photo-<subject>-<use>-<width>x<height>`. `asset.photo._note` tells the agent when and how to use it.

```css
.news-card       { overflow: hidden; }
.news-card-image { height: calc(var(--spacing-4) * 3);   /* 96 px */
                   background: var(--asset-photo-construction-news-card-image-default-880x200) center / cover no-repeat; }
```

Cost: the token block is inlined into every atlas master that carries `<style id="atlas-tokens">`, so each of those pages grows by ~31 KB.

The same sync touches every one of those masters, so a PR that changes this token is an in-flight PR for all of their pages, and an HDW run on any of them adopts its branch. Merge it promptly, and never push to its branch again once it has merged.

## Changing it

1. Re-encode from the original into the files here. Keep the file names.
2. Set `tokens.json` → `asset.photo.construction-news-card-image-default-880x200` to `url("data:image/avif;base64,<img-construction-880x200.avif, base64>")`.
3. `npm run build:tokens`, `npm run build:master-tokens`, then `npm run check`.
