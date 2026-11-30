# Confetti — proposed antares component (`confetti`)

**Status: PROPOSED (NET-NEW).** Not governed — promotion out of `_proposed/` is a separate follow-up on the design owner's explicit instruction (AGENTS.md, asset & component runbook).

**What it is:** the short celebratory particle burst OneBid fires from a control. It is behaviour, not artwork — there is no image file, so it is not in `media.json` and never will be.

**Provenance:** read from `hubexo/frontendweb_react_tnlm` → `apps/onebid` at `origin/master` `c9fd10905` (2026-11-30), which renders `react-confetti-explosion` `^3.0.3`. Every value below is a prop at a call site or a default in that library's `dist/index.esm.js`. No production capture shows the burst: `reference/bidocean/project-detail/states.json` records it as "not frozen into the capture", so this spec is code-sourced, not pixel-verified.

## Files

| File | Purpose |
| --- | --- |
| `confetti.js` | Dependency-free port of the library. Exposes `antaresConfetti.burst(anchorEl, preset)`. |
| `demo.html` | Preview harness — open it in a browser and click a button. Not a page. |

## Where production fires it

| Preset | Call site (`apps/onebid/src/…`) | Fires when |
| --- | --- | --- |
| `won` / `won-large` | `pages/ProjectTrackerUS/components/tracker-actions.tsx`, `pages/DashboardUS/components/tracker-actions.tsx` | A project is moved **into** the Won folder, after the save succeeds. Not on leaving Won, and not for Interested / Quoted / Lost. |
| `new-view` | `components/new-view-tooltip/index.tsx` | The "new view" tooltip opens. |

## Spec

| Prop | `won` | `won-large` | `new-view` | Library default |
| --- | --- | --- | --- | --- |
| particleCount | 30 | 30 | 50 | 100 |
| particleSize (px) | 2 | 4 | 3 | 12 |
| width (px, horizontal spread) | 100 | 100 | 80 | 1000 |
| height (px, fall distance) | 80 | 80 | 80 | 120vh |
| force | 1 | 1 | 1.5 | 0.5 |
| duration (ms) | 2000 | 2000 | 2200 | 2200 |
| lifetime (ms, unmounted by the app) | 1500 | 1500 | 2000 | — |
| zIndex | 1300 | 1300 | 1300 | none |

- `won` is the tracker button at `size="small"` (the component default); `won-large` is `size="large"`. Read the `size` prop at the call site of the page you are building — do not guess from the pixel size.
- **Origin:** the top-centre of the control (the Won button; the tooltip's party image). The layer is `position: fixed` over the viewport with `pointer-events: none`, so it never blocks a click.
- **Lifetime is shorter than duration on purpose.** Production unmounts the Won burst at 1500 ms while particles are still falling; the port does the same.
- Particle shape, per-particle timing and easing are randomised by the library; `confetti.js` reproduces that maths unchanged.

## Colours — not antares tokens

OneBid passes no `colors`, so the library's defaults render:

| Value | antares token |
| --- | --- |
| `#FFC700` | none |
| `#FF0000` | `--color-red-bci` |
| `#2E3191` | none |
| `#41BBC7` | none |

Three of the four have no token. A page that uses this component therefore carries raw hex it cannot tokenise. Until the design owner decides (add tokens, or re-colour the burst to the antares palette — which would be a production change), the page records a `deviations[]` entry for the `no raw hex` rule and lists the three values in `token_delta`. Do not substitute "close" antares colours in the prototype.

## States

`idle` (nothing rendered) → `bursting` (for `lifetime` ms) → `idle`. Re-triggering while a burst is running restarts it (production clears the pending timeout).

## Using it in a prototype

1. Inline the contents of `confetti.js` in a `<script>` in the page's `index.html` — pages are self-contained and do not link into `design-system/`.
2. Call `antaresConfetti.burst(el, '<preset>')` at the moment the trigger becomes active, e.g. when the Won toggle turns on.
3. In the handoff island: classify the part `NET-NEW`, point `component` at this folder, add the `deviations[]` / `token_delta` rows above, and list the trigger as a `FUNC-*` requirement — the front end already has it (`ConfettiExplosion`), so the mapping is REUSE on their side.
4. It is a transient interaction, not a state chip: it goes in the state worksheet's interaction coverage, not the chip list.

## FE mapping

- target: `ConfettiExplosion` from `react-confetti-explosion` (already a dependency of `apps/onebid` and `apps/leadmanager`)
- rules: reuse an existing preset's props; a new set of props is an EXTENSION and needs the design owner.

## Open

- Colours have no tokens (above).
- The library does not honour `prefers-reduced-motion`, and neither does this port. Whether the burst should be suppressed for those users is an accessibility decision for the design owner.
- `apps/leadmanager` uses the same library with its own call sites; this spec covers OneBid only. Atlas has no confetti proposal yet.
