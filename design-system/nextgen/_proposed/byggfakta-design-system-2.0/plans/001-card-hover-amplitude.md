# 001 — Card hover: raise amplitude, split enter/exit timing

**Status:** NOT STARTED
**Source stamp:** `tokens/colors.css` v1786... , `HomeScreen.dc.html` (post motion-audit edits). No git in this environment — verify the excerpts below still match before editing.
**Addresses findings:** 1 (HIGH), 2 (HIGH), 3 (MED)

## Problem

Card hover timing is already correct — measured live at `background-color / 0.12s / cubic-bezier(0.22, 1, 0.36, 1)` on all 14 hover targets. The reason it still reads as broken is **amplitude and symmetry**, not speed:

1. `--card-hover` (`#f7f7f2`) against `--card` (`#ffffff`) is a ~2 point L\* change. At 444×92px that is at the threshold of perception — users see motion happen and cannot tell what changed.
2. The saved-work cards have no border, no shadow, and a background identical to the page. They have no resting identity, so hover is doing 100% of the affordance work at 2% strength.
3. Enter and exit are both 120ms. Passing the pointer down a 10-item list produces ten complete in-and-out cycles.

## Conventions to follow

This design system routes everything through tokens. **Never** bind a `--brand-*` primitive directly in a component — go through the semantic layer in `tokens/colors.css` (see `CLAUDE.md` → Color ramps).

Motion tokens live in `tokens/elevation.css`. Never hardcode a `ms` value. Exemplar of a correct hover transition, `components/navigation/breadcrumb/Breadcrumb.jsx:7`:

```css
.hbx-breadcrumb-link{color:inherit;text-decoration:none;transition:color var(--duration-color) var(--ease-out)}
```

Existing hover tokens for reference:

| Token | Value | Used on |
| --- | --- | --- |
| `--card-hover` | `#f7f7f2` (`--brand-earth-01`) | cards — the subject of this plan |
| `--secondary-hover` | `#d9d9d5` (`--brand-earth-02`) | secondary buttons |
| `--tabs-background-dark` | `#edede5` | tab strip |

Earth ramp, for picking values: `01 #f7f7f2` · `02 #d9d9d5` · `03 #babbb7` · `04 #9c9d9a`.

## Steps

### Step 1 — Add an exit duration token

File: `tokens/elevation.css`

Find, in the Motion block:

```css
  /* colour / border / background only */
  --duration-color: 120ms; /* @kind other */
```

Replace with:

```css
  /* colour / border / background only */
  --duration-color: 120ms; /* @kind other */
  /* hover LEAVE — slower than enter so sweeping a list does not strobe */
  --duration-hover-out: 200ms; /* @kind other */
```

Do not change `--duration-color`. Enter stays at 120ms.

### Step 2 — Strengthen the card hover token

File: `tokens/colors.css`, line ~114.

Find:

```css
  --card-hover: var(--brand-earth-01);
```

Replace with:

```css
  /* One ramp step darker than the earth-01 surface family. earth-01 is the
     app shell, sidebar, muted and secondary surface — a card hovering TO it
     just made the card match the sidebar. This is a state, so it sits
     between the surface (earth-01) and the border (earth-02). */
  --card-hover: #edede5;
```

`#edede5` is the value `--tabs-background-dark` already uses, so this introduces no new colour to the system. Do **not** use `--brand-earth-02` (`#d9d9d5`) — at 444×92 that reads as a selected state, not a hover.

Leave `--accent`, `--muted`, `--secondary` and `--sidebar-background` untouched.

### Step 3 — Split enter and exit timing on the hover targets

File: `HomeScreen.dc.html`

There are two hover-target shapes, 14 elements total. Both currently carry the same transition string added in the previous pass.

**3a — Saved-work cards (4 occurrences).** Find each:

```
border-radius:14px;background:var(--card);padding:16px;transition:background-color var(--duration-color) var(--ease-out)" style-hover="background:var(--card-hover)"
```

Replace with:

```
border-radius:14px;background:var(--card);border:1px solid var(--border);padding:16px;transition:background-color var(--duration-hover-out) var(--ease-out),border-color var(--duration-hover-out) var(--ease-out)" style-hover="background:var(--card-hover);border-color:var(--card-hover);transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)"
```

Two things happen here. The `border:1px solid var(--border)` gives the card a resting identity (finding 2) — it is currently a white rectangle on a white page. And the transition declared on the **base** style is the LEAVE duration (200ms) while the one inside `style-hover` is the ENTER duration (120ms). That is the standard CSS idiom for asymmetric hover: the hovered rule's transition governs entering, the base rule's governs leaving.

**3b — Notification rows (10 occurrences).** Find each:

```
padding:22px 14px;color:inherit;text-decoration:none;transition:background-color var(--duration-color) var(--ease-out)" style-hover="background:var(--card-hover)"
```

Replace with:

```
padding:22px 14px;color:inherit;text-decoration:none;transition:background-color var(--duration-hover-out) var(--ease-out)" style-hover="background:var(--card-hover);transition:background-color var(--duration-color) var(--ease-out)"
```

No border here — these are rows in a list that already has `border-bottom` separators on the `<li>`.

## Scope boundaries

- **Do not** touch any file under `components/`. The `Card` component itself has no hover state and should not gain one in this plan — card hover is currently a page-level decision, and changing that is a separate product call.
- **Do not** change `--duration-color` (120ms), `--ease-out`, or any other existing motion token.
- **Do not** add a shadow, a `transform`, or a lift to the cards. This system's `tokens/elevation.css` states hierarchy comes from flat colour and 1px borders, not shadow.
- **Do not** touch `--accent`, `--muted`, `--secondary`, `--sidebar-background`, or the `--brand-*` primitives.
- **Do not** add hover to the map, chart, or avatar surfaces.

## Verification

**Mechanical**

1. Open `HomeScreen.dc.html`. In the console:
   ```js
   getComputedStyle(document.documentElement).getPropertyValue('--card-hover')   // '#edede5'
   getComputedStyle(document.documentElement).getPropertyValue('--duration-hover-out') // '200ms'
   ```
2. Confirm 14 elements still carry the hover class and that leave duration is 200ms at rest:
   ```js
   const s=[...document.styleSheets].filter(x=>{try{return x.cssRules.length}catch(e){return false}});
   let cls=null; for(const sh of s) for(const r of sh.cssRules)
     if(r.selectorText&&/:hover/.test(r.selectorText)&&/--card-hover/.test(r.cssText))
       cls=r.selectorText.replace(/^\./,'').replace(':hover','');
   const els=[...document.querySelectorAll('.'+cls)];
   [els.length, getComputedStyle(els[0]).transitionDuration]  // [14, '0.2s']
   ```
3. No console errors; `check_design_system` reports no new issues.

**Feel-check — this is the part that matters**

4. Hover a single saved-work card. The change must be unmistakable on first sight, without comparing against a neighbour. If you have to look twice, `#edede5` was still too weak — report back rather than picking a darker value yourself.
5. Sweep the pointer top-to-bottom down the notification list in about one second. Rows should feel like they light and settle behind the cursor, not flicker. If it still strobes, raise `--duration-hover-out` to 240ms and re-check — do not shorten `--duration-color`.
6. Move the pointer onto a card and immediately off. The leave must be visibly gentler than the enter. If they feel identical the two-transition idiom in step 3 was not applied correctly — check that the `transition` inside `style-hover` survived.
7. Record the list sweep and step through it frame by frame. Look for a frame where a row is mid-fade while an adjacent row is already fully lit — that is correct. Two rows fully lit at once is a bug.
8. Re-check at 200% browser zoom and on a colour-managed external display. `#edede5` on `#ffffff` is a small delta and can vanish on a cheap panel — if it does, that is evidence for finding 4 (the surface family collision) and should be raised as a product decision, not patched here.

**Reduced motion**

9. Enable `prefers-reduced-motion: reduce`. Hover should still change colour — colour is not movement and must not be removed. Only confirm nothing was accidentally gated.
