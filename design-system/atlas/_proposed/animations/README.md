# Animations — proposed atlas celebration animations (`animations`)

**Status: PROPOSED (NET-NEW).** Two Lottie animations for LeadManager (atlas), supplied by the design owner (Dec 2026). Not in the front-end yet (`frontendweb_react_tnlm/apps/leadmanager/src/assets/animations/` has other Lottie files, not these). Not tied to a ticket yet. Promotion out of `_proposed/` is a separate follow-up, never part of a ticket PR.

| Animation | What it shows | Source (Lottie) | Token |
| --- | --- | --- | --- |
| Party popper | A purple-and-orange striped party popper that pops out stars, dots and streamers, then settles | `anim-party-popper-500x500.lottie` — 500 × 500, 30 fps, 1.4 s, plays once | `asset-animation-party-popper-120x120` |
| Confetti burst | Teal, orange and peach confetti and stars that burst out from the centre and drift down. No background: an overlay | `anim-confetti-burst-940x752.lottie` — 940 × 752, 60 fps, 2 s, plays once (Lottie layer name `Explode_Export`) | `asset-animation-confetti-burst-470x376` |

The `.lottie` files are the originals, byte for byte (`Confetti.lottie` and `Animation - 1723815216670.lottie` as supplied). **They are the source**: the front-end plays them with `lottie-react` (already a dependency of `apps/leadmanager`) or `@lottiefiles/dotlottie-react`; a dotLottie file is a zip whose `animations/*.json` is the plain Lottie JSON `lottie-react` takes.

## Why these are also tokens

The design-creation agent reads no image or animation file in this repo, and CSS cannot play a Lottie. So each animation is also rendered to an animated WebP and stored as an atlas token whose value is that WebP as a data URI (`tokens.json` → `asset.animation`). The token name is all the agent's composer sees, so it says what the animation shows and how big to show it: `asset-animation-<subject>-<width>x<height>`. `asset.animation._note` tells the agent when and how to use them.

| File | Size | Rendered from |
| --- | --- | --- |
| `anim-party-popper-240x240.webp` | 84 KB | the party popper at 48 %, so it is sharp at 120 × 120 px on a 2× screen |
| `anim-confetti-burst-470x376.webp` | 70 KB | the confetti burst at 50 % (confetti pieces stay crisp at 1×) |

Both WebPs are **15 fps** (every second Lottie frame at 30 fps), play the animation, **hold the last frame for 1 s, then loop**, so a reviewer opening any state sees the motion. That is a prototype convenience: the Lottie files play once. Cost: the token block is inlined into every atlas master that carries `<style id="atlas-tokens">` (15 today), so each grows by about 205 KB. At 30 fps the party popper alone would be 172 KB.

The same sync touches every one of those masters, so a PR that changes these tokens is an in-flight PR for all of their pages, and an HDW run on any of them adopts its branch. Merge it promptly, and never push to its branch again once it has merged.

## Using one

```css
/* party popper, e.g. above a success message */
.celebrate-popper { width: 120px; height: 120px;
                    background: var(--asset-animation-party-popper-120x120) center / contain no-repeat; }

/* confetti burst, one overlay layer over the dialog or card being celebrated */
.celebrate-burst  { position: absolute; inset: 0; pointer-events: none;
                    background: var(--asset-animation-confetti-burst-470x376) center / contain no-repeat; }
```

Both are decoration: `aria-hidden="true"`. A page needs no `@keyframes` of its own. Colours inside the animations are not atlas tokens (party popper `#9831E7 #A54FE7 #D46F24 #FE5959 #FE852B #FE9F59`, confetti burst `#00C1A2 #00DDB3 #FBDDC6 #FF8E3A`); a page that uses them records a `deviations[]` entry.

## Changing one

1. Replace the `.lottie` here. Keep the file name.
2. Render the frames transparent with lottie-web's SVG renderer in headless Chromium (party popper: every frame at 0.48 scale, then every second frame; confetti burst: every second frame at 0.5 scale), and encode an animated WebP: lossy q70, alpha q70, 67 ms per frame, last frame +1000 ms, `loop=0`.
3. Set `tokens.json` → `asset.animation.<name>` to `url("data:image/webp;base64,<the .webp, base64>")`.
4. `npm run build:tokens`, `npm run build:master-tokens`, then `npm run check`.
