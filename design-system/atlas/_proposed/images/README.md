# Images — proposed atlas photography (`images`)

**Status: PROPOSED (NET-NEW).** Photographs for LeadManager (atlas) that are not in the front-end yet (`frontendweb_react_tnlm/apps/*/src/assets/`). Supplied by the design owner. Promotion out of `_proposed/` is a separate follow-up, never part of a ticket PR.

## `img-construction`

An aerial photo of a city construction site: an excavation and piling rig in the foreground, a pedestrian square and a busy bus road behind it. 3 : 2, landscape.

| File | Size | Use |
| --- | --- | --- |
| `img-construction-800x533.avif` | 70 KB | up to 800 px wide at 1×, or up to 400 px at 2× |
| `img-construction-800x533.webp` | 96 KB | fallback for the same |
| `img-construction-1600x1067.avif` | 195 KB | up to 1600 px wide at 1×, or up to 800 px at 2× (hero, banner) |
| `img-construction-1600x1067.webp` | 303 KB | fallback for the same |

Encoded from the original (4896 × 3264 JPEG, 2.5 MB) with Lanczos resampling; AVIF q55 / q50, WebP q65 / q60. Metadata stripped. The photo is full of fine detail (crowds, buses, rubble), so it compresses less than a typical photo; at these settings it is visually identical to the lossless resize. Re-encode from the original — never re-save one of these files.

```html
<picture>
  <source type="image/avif" srcset="img-construction-800x533.avif 800w, img-construction-1600x1067.avif 1600w">
  <img src="img-construction-800x533.webp"
       srcset="img-construction-800x533.webp 800w, img-construction-1600x1067.webp 1600w"
       sizes="(max-width: 800px) 100vw, 800px"
       width="800" height="533" alt="Construction site in a city centre" loading="lazy" decoding="async">
</picture>
```

As a background: `background: url(img-construction-1600x1067.avif) center / cover no-repeat;` (`image-set()` with the WebP if older browsers matter).

## As a token — `asset-photo-construction-800x533`

The design-creation agent reads no image file (see `../seasonal-assets/README.md`), so the 800 px AVIF is also an atlas token, `asset-photo-construction-800x533`, whose value is that file as a base64 data URI (`tokens.json` → `asset.photo.construction-800x533`). A token name is all the agent's composer sees, so the name says what it is and its size: `asset-photo-<subject>-<width>x<height>`. `asset.photo._note` tells the agent how to use it.

```css
.hero-photo { aspect-ratio: 3 / 2; background: var(--asset-photo-construction-800x533) center / cover no-repeat; }
```

Cost: the token block is inlined into every atlas master that carries `<style id="atlas-tokens">`, so each of those pages grows by ~94 KB. The token stays at 800 px for that reason. A page that needs it sharper than 800 px wide uses the 1600 px file, not the token.

## Changing it

1. Re-encode from the original into the files here. Keep the file names: the 800 px name is the token name.
2. Set `tokens.json` → `asset.photo.construction-800x533` to `url("data:image/avif;base64,<img-construction-800x533.avif, base64>")`.
3. `npm run build:tokens`, `npm run build:master-tokens`, then `npm run check`.
