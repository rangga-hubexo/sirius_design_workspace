# Animations — proposed atlas celebration animations (`animations`)

**Status: PROPOSED (NET-NEW).** Two Lottie animations for LeadManager (atlas), supplied by the design owner (Dec 2026). Not in the front-end yet (`frontendweb_react_tnlm/apps/leadmanager/src/assets/animations/` has other Lottie files, not these). Not tied to a ticket yet. Promotion out of `_proposed/` is a separate follow-up, never part of a ticket PR.

| Animation | What it shows | Source (Lottie) | Token |
| --- | --- | --- | --- |
| Party popper | A purple-and-orange striped party popper that pops out stars, dots and streamers, then settles | `anim-party-popper-500x500.lottie` — 500 × 500, 30 fps, 1.4 s, plays once | `asset-animation-party-popper-120x120` |
| Confetti burst | Teal, orange and peach confetti and stars that burst out from the centre, drift down and fade away. No background: an overlay | `anim-confetti-burst-940x752.lottie` — 940 × 752, 60 fps, plays once (Lottie layer name `Explode_Export`). **Play frames 0–140, not to its `op` of 120** (see below) | `asset-animation-confetti-burst-470x376` |

**The confetti file stops before its pieces have faded.** Every piece in it fades out from frame 110 to frame 140 (opacity 100 → 0), but the composition ends at `op: 120`, so played as supplied it stops with the pieces still about 70 % visible and leaves them frozen on screen. The front-end must play it through frame 140 so the fade completes and nothing is left behind: with lottie-web / `lottie-react`, `playSegments([0, 141], true)`, or set the JSON's `op` to 141 before loading it. The `.lottie` file here stays byte-for-byte as supplied.

The `.lottie` files are the originals, byte for byte (`Confetti.lottie` and `Animation - 1723815216670.lottie` as supplied). **They are the source**: the front-end plays them with `lottie-react` (already a dependency of `apps/leadmanager`) or `@lottiefiles/dotlottie-react`; a dotLottie file is a zip whose `animations/*.json` is the plain Lottie JSON `lottie-react` takes.

## Why these are also tokens

The design-creation agent reads no image or animation file in this repo, and CSS cannot play a Lottie. So each animation is also rendered to an animated WebP and stored as an atlas token whose value is that WebP as a data URI (`tokens.json` → `asset.animation`). The token name is all the agent's composer sees, so it says what the animation shows and how big to show it: `asset-animation-<subject>-<width>x<height>`. `asset.animation._note` tells the agent when and how to use them.

| File | Size | Rendered from |
| --- | --- | --- |
| `anim-party-popper-240x240.webp` | 59 KB | the party popper at 48 %, so it is sharp at 120 × 120 px on a 2× screen |
| `anim-confetti-burst-940x752.webp` | 93 KB | the confetti burst at 100 %, frames 0–140, so it stays sharp when a dialog shows it larger than 470 × 376 (NLM-1339 shows it at 880 × 704 over the whole dialog) |

Both WebPs are **15 fps** (67 ms per frame) and **loop every 3.0 s in step**, so a reviewer opening any state sees the motion and the two always start together:

- party popper: plays its 1.4 s, then rests on its last frame for 1.6 s;
- confetti burst: plays 2.33 s (frames 0–140, which includes the pieces' own fade-out), then shows an empty frame for 0.6 s.

That is a prototype convenience: the Lottie files play once. Keep the two loops the same length; if one changes, re-time the other. The token name keeps the confetti's 470 × 376 display size even though the bitmap is 940 × 752, the same way the party popper's 120 × 120 token holds a 240 × 240 bitmap. Cost: the token block is inlined into every atlas master that carries `<style id="atlas-tokens">` (15 today), so each grows by about 205 KB.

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
2. Render the frames transparent with lottie-web's SVG renderer in headless Chromium (party popper: every second frame at 0.48 scale, frames 0–40; confetti burst: every fourth frame at full scale, frames 0–140, after setting the JSON's `op` to 141), and encode an animated WebP: lossy q70, alpha q70, 67 ms per frame, `loop=0`. Pad each loop to 3000 ms: the party popper holds its last frame, and the confetti gets one extra fully transparent frame.
3. Set `tokens.json` → `asset.animation.<name>` to `url("data:image/webp;base64,<the .webp, base64>")`.
4. `npm run build:tokens`, `npm run build:master-tokens`, then `npm run check`.
