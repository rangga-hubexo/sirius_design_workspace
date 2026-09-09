import * as React from 'react';
import { injectCSS } from './style-utils.js';

/* Shared motion primitives — the single source for the keyframes and the
   enter/exit contract every overlay reuses.

   Overlays use TRANSITIONS, not keyframes. A transition retargets from
   wherever the element currently is, so re-opening a popover mid-close
   picks up from its current scale instead of restarting from the start
   frame. Keyframes are reserved for genuinely looping motion (`hbx-spin`).

   Never redefine `hbx-spin` or the `.hbx-pop` classes locally: duplicate
   names silently override each other depending on inject order. */
export function injectMotion() {
  injectCSS('hbx-motion-css', `
@keyframes hbx-spin{to{transform:rotate(360deg)}}
.hbx-pop{opacity:1;transform:scale(1);transition:opacity var(--duration-enter) var(--ease-out),transform var(--duration-enter) var(--ease-out)}
.hbx-pop--cx{transform:translateX(-50%) scale(1)}
.hbx-pop--cy{transform:translateY(-50%) scale(1)}
@starting-style{.hbx-pop{opacity:0;transform:scale(.96)}.hbx-pop--cx{opacity:0;transform:translateX(-50%) scale(.96)}.hbx-pop--cy{opacity:0;transform:translateY(-50%) scale(.96)}}
.hbx-pop[data-state=closed]{opacity:0;transform:scale(.96);transition-duration:var(--duration-exit)}
.hbx-pop--cx[data-state=closed]{opacity:0;transform:translateX(-50%) scale(.96)}
.hbx-pop--cy[data-state=closed]{opacity:0;transform:translateY(-50%) scale(.96)}
@media (prefers-reduced-motion:reduce){
.hbx-pop,.hbx-pop[data-state=closed]{transform:none}
.hbx-pop--cx,.hbx-pop--cx[data-state=closed]{transform:translateX(-50%)}
.hbx-pop--cy,.hbx-pop--cy[data-state=closed]{transform:translateY(-50%)}
@starting-style{.hbx-pop{transform:none}.hbx-pop--cx{transform:translateX(-50%)}.hbx-pop--cy{transform:translateY(-50%)}}
}
@media (prefers-reduced-motion:reduce){.hbx-spinner,.hbx-spinner-icon,.hbx-toast-spinner{animation-duration:calc(var(--spin-duration) * 2)}}
`);
}

/* Duration tokens read from the token layer instead of duplicated as JS
   literals. Every timing-dependent bit of JS in the system goes through this,
   so changing a token can never leave an animation cut off mid-flight. */
const msCache = {};
export function tokenMs(name, fallback) {
  if (msCache[name] != null) return msCache[name];
  if (typeof document === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const n = raw.endsWith('ms') ? parseFloat(raw) : raw.endsWith('s') ? parseFloat(raw) * 1000 : NaN;
  msCache[name] = Number.isFinite(n) ? n : fallback;
  return msCache[name];
}

export function exitMs() { return tokenMs('--duration-exit', 150); }

/* Measures the active child of a track and returns the geometry for a single
   sliding indicator element. Used by Toggle and Tabs — the two components in
   the system that are the same object visually (a track with one moving
   marker), so they must move identically.

   `activeSelector` finds the current item inside the ref'd root; `deps` is
   what re-measures (the selected value).

   Three things this handles that a naive left/width read does not:
   - **No mount pop.** Measuring runs in `useLayoutEffect`, before paint, so the
     marker is present on the first frame instead of appearing one frame late.
   - **Resize and webfont swap.** Without re-measuring, the marker stays where
     it was and reads as permanently misaligned, not mid-animation.
   - **Settling.** A resize-driven re-measure sets `settling`, which the CSS
     turns into `transition:none` for one frame, so the marker tracks the new
     layout instead of animating across to it.
   - **Instant moves.** `markInstant()` before a value change flags the next
     move as keyboard-initiated: the system never animates a keyboard action,
     and arrowing across five tabs must not fire five slides. The request is
     **ignored while a move is already in flight** — cutting a transition
     mid-slide teleports the marker, which is a velocity discontinuity, and a
     transition already retargets smoothly from wherever it currently is.

   Two output styles. `scaleStyle` is transform-only and is the correct choice
   — but it distorts a border-radius, so a full pill (Toggle, and Tabs' rounded
   variant) has to use `style`, which transitions `width`. That is the system's
   second sanctioned layout-property animation after the accordion's
   `grid-template-rows`; the element is absolutely positioned, so it relayouts
   only itself. Anything without a radius uses `scaleStyle`. */
const SCALE_BASE = 100;
const useIsoLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

export function useSlidingIndicator(rootRef, activeSelector, deps, durationVar = '--duration-fast') {
  const [box, setBox] = React.useState({ left: 0, width: 0, ready: false });
  const [settling, setSettling] = React.useState(false);
  const instantRef = React.useRef(false);
  const movedAtRef = React.useRef(-Infinity);
  const [instant, setInstant] = React.useState(false);

  const measure = React.useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const active = root.querySelector(activeSelector);
    if (!active) { setBox((s) => ({ ...s, ready: false })); return; }
    const rootBox = root.getBoundingClientRect();
    const b = active.getBoundingClientRect();
    setBox({ left: b.left - rootBox.left, width: b.width, ready: true });
  }, [rootRef, activeSelector]);

  useIsoLayoutEffect(() => {
    const now = typeof performance === 'undefined' ? Date.now() : performance.now();
    const inFlight = now - movedAtRef.current < tokenMs(durationVar, 150);
    const goInstant = instantRef.current && !inFlight;
    instantRef.current = false;
    if (!goInstant) movedAtRef.current = now;
    setInstant(goInstant);
    measure();
  }, [deps, measure, durationVar]);

  /* Re-measures on reflow (font swap, label change, container resize).
     Two things it must NOT observe or fight:
     - the marker itself (`aria-hidden`) — its own animating `width` would
       re-fire this observer every frame;
     - a move already in flight — `settling` kills the transition to snap a
       reflow, so firing it mid-slide snaps and restarts the animation on
       every frame. That is the wiggle. Reflow during a move just re-targets
       the transition, which is what we want anyway. */
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => {
      const now = typeof performance === 'undefined' ? Date.now() : performance.now();
      if (now - movedAtRef.current >= tokenMs(durationVar, 150)) setSettling(true);
      measure();
    });
    ro.observe(root);
    Array.from(root.children).forEach((c) => { if (c.getAttribute('aria-hidden') !== 'true') ro.observe(c); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, [rootRef, measure, durationVar]);

  React.useEffect(() => {
    if (!settling) return undefined;
    const id = window.requestAnimationFrame(() => setSettling(false));
    return () => window.cancelAnimationFrame(id);
  }, [settling, box]);

  return {
    ready: box.ready,
    settling,
    instant,
    /* radius-safe, transitions width */
    style: { width: box.width, transform: `translateX(${box.left}px)` },
    /* transform-only; pair with width:100px and transform-origin:left */
    scaleStyle: { transform: `translateX(${box.left}px) scaleX(${box.width / SCALE_BASE})` },
    markInstant: () => { instantRef.current = true; },
    measure,
  };
}

/* Keeps an element mounted for the exit duration after `open` goes false so
   it can animate out. Returns the mount flag and a data-state value for CSS.
   Re-opening during the exit cancels the unmount — paired with a transition
   (not a keyframe) the element simply reverses from where it is. */
export function usePresence(open, ms) {
  const [mounted, setMounted] = React.useState(!!open);
  React.useEffect(() => {
    if (open) { setMounted(true); return undefined; }
    if (!mounted) return undefined;
    const t = window.setTimeout(() => setMounted(false), ms == null ? exitMs() : ms);
    return () => window.clearTimeout(t);
  }, [open, mounted, ms]);
  return { mounted, state: open ? 'open' : 'closed' };
}
