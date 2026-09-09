import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { useSlidingIndicator } from '../../shared/motion.js';

/* One moving marker, not two blinking states. `Tabs variant="rounded"` and
   `Toggle` are the same object visually — a pill track with a pill marker — so
   they share `useSlidingIndicator` and must move identically. The marker uses
   --ease-out at --duration-fast: --ease-spring stays reserved for Toggle,
   which is pressed far more often and earns the overshoot.

   The underlined marker is transform-only (`scaleX` off a 100px base). The
   rounded marker transitions `width` instead: it is a full pill, and `scaleX`
   stretches the end caps into ellipses. See `useSlidingIndicator`.

   Its two edges are driven by two properties (`transform` moves the left edge,
   `width` the right), so both take ONE curve — --ease-in-out, the token for a
   change with no arrival event. The pill is a rigid body repositioning between
   two places it already occupies; two different curves make it rubber, and
   --ease-out on both front-loads the travel so the trailing cap lands while
   the leading edge is still settling. Critically damped, both edges leave and
   arrive at zero velocity together.

   Triggers acknowledge on `:active` — pointer-DOWN — at zero duration, and
   commit on release. Waiting for the click to show anything reads as lag. The
   acknowledgment is a colour step, not a scale: a pill scaling inside a 4px
   track jitters, and the marker arriving is the real confirmation.

   Counts in triggers: primary NumberBadge is reserved for the ACTIVE tab.
   Neutral badge variants (default/secondary/muted) on an INACTIVE trigger are
   demoted here to a quiet chip that never matches the track surface — white
   on the light/dark tracks, --tabs-background-dark on page-surface bars
   (underlined, bg-transparent). Semantic variants (success, active) pass
   through untouched. */
injectCSS('hbx-tabs-css', `
.hbx-tabs{display:flex;flex-direction:column}
.hbx-tabs--rounded{gap:8px}
.hbx-tabs-list{position:relative;width:100%;align-items:center;box-sizing:border-box}
.hbx-tabs-list--rounded{display:inline-flex;justify-content:flex-start;gap:4px;border-radius:var(--radius-full);padding:4px;color:var(--muted-foreground)}
.hbx-tabs-list--rounded.hbx-tabs-list--bg-light{background:var(--muted)}
.hbx-tabs-list--rounded.hbx-tabs-list--bg-dark{background:var(--tabs-background-dark)}
.hbx-tabs-list--rounded.hbx-tabs-list--bg-transparent{background:transparent;border:1px solid var(--border)}
.hbx-tabs-list--underlined{display:flex;border-bottom:1px solid var(--border);padding:0 4px}
.hbx-tabs-indicator{position:absolute;left:0;pointer-events:none;transition:transform var(--duration-fast) var(--ease-out)}
.hbx-tabs-indicator[data-settling=true],.hbx-tabs-indicator[data-instant=true]{transition:none}
.hbx-tabs-indicator--rounded{top:4px;bottom:4px;border-radius:var(--radius-full);background:var(--tabs-active);z-index:0;transition:transform var(--duration-fast) var(--ease-in-out),width var(--duration-fast) var(--ease-in-out)}
.hbx-tabs-indicator--underlined{bottom:-1px;height:2px;width:100px;transform-origin:left;background:var(--primary)}
.hbx-tabs-trigger{position:relative;z-index:1;cursor:pointer;font:var(--type-body-sm-medium);transition:color var(--duration-color) var(--ease-out),background-color var(--duration-color) var(--ease-out);outline:none;background:none;white-space:nowrap;box-sizing:border-box}
.hbx-tabs-trigger:focus-visible{box-shadow:var(--focus-ring)}
.hbx-tabs-trigger:disabled{pointer-events:none;opacity:.5}
.hbx-tabs-trigger--rounded{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:32px;border:1px solid transparent;border-radius:var(--radius-full);padding:0 20px;color:var(--muted-foreground)}
.hbx-tabs-trigger--rounded[data-state=active]{color:var(--foreground)}
.hbx-tabs-trigger--underlined{border:0;padding:0 20px 8px;text-align:center;color:var(--muted-foreground)}
.hbx-tabs-trigger--underlined[data-state=active]{color:var(--foreground)}
.hbx-tabs-list--fill .hbx-tabs-trigger--underlined{flex:1}
@media (hover:hover) and (pointer:fine){
.hbx-tabs-trigger--rounded:hover:not([data-state=active]){background:color-mix(in oklab,var(--secondary-hover) 50%,transparent)}
.hbx-tabs-trigger--underlined:hover:not([data-state=active]){color:var(--foreground)}
}
@media (hover:hover) and (pointer:fine) and (prefers-contrast:more){
.hbx-tabs-trigger--rounded:hover:not([data-state=active]){background:var(--secondary-hover)}
}
.hbx-tabs-trigger--rounded:active:not([data-state=active]){background:var(--secondary-hover);transition-duration:0ms}
@media (pointer:coarse){.hbx-tabs-trigger--rounded::before{content:"";position:absolute;inset:-6px 0;border-radius:inherit}}
.hbx-tabs-trigger--underlined:active:not([data-state=active]){color:var(--foreground);transition-duration:0ms}
@media (prefers-reduced-motion:reduce){.hbx-tabs-indicator{transition:none}}
.hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--default,.hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--secondary,.hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--muted{background:var(--tabs-background-dark);color:var(--muted-foreground)}
.hbx-tabs-list--bg-light .hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--default,.hbx-tabs-list--bg-light .hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--secondary,.hbx-tabs-list--bg-light .hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--muted,.hbx-tabs-list--bg-dark .hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--default,.hbx-tabs-list--bg-dark .hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--secondary,.hbx-tabs-list--bg-dark .hbx-tabs-trigger[data-state=inactive] .hbx-number-badge--muted{background:var(--background)}
.hbx-tabs-content{flex:1;outline:none}
`);

const TabsCtx = React.createContext(null);
let uid = 0;

function Tabs({ variant = 'rounded', value, defaultValue, onValueChange, className, style, children, ...props }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const idRef = React.useRef(null);
  if (idRef.current === null) { uid += 1; idRef.current = `hbx-tabs-${uid}`; }
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const markInstantRef = React.useRef(null);
  const setValue = (v, opts) => {
    if (v === current) return;
    /* The system never animates a keyboard-initiated action: arrowing across
       five tabs must not fire five slides. */
    if (opts && opts.instant && markInstantRef.current) markInstantRef.current();
    if (!isControlled) setInternal(v);
    if (onValueChange) onValueChange(v);
  };
  return (
    <TabsCtx.Provider value={{ variant, value: current, setValue, baseId: idRef.current, markInstantRef }}>
      <div data-slot="tabs" className={cx('hbx-tabs', variant === 'rounded' && 'hbx-tabs--rounded', className)} style={style} {...props}>{children}</div>
    </TabsCtx.Provider>
  );
}

/* `width` applies to the underlined variant only. `hug` — the marker matches
   its label — is the default: with two tabs, `fill` gives each an underline
   half the container wide, which reads as a segmented control that lost its
   pill. `fill` is kept for toolbars that need equal columns. */
function TabsList({ background = 'light', width = 'hug', className, style, children, ...props }) {
  const ctx = React.useContext(TabsCtx);
  const variant = ctx ? ctx.variant : 'rounded';
  const ref = React.useRef(null);
  const indicator = useSlidingIndicator(ref, '[data-state="active"]', ctx ? ctx.value : null);

  React.useEffect(() => { if (ctx) ctx.markInstantRef.current = indicator.markInstant; });

  /* Roving tabindex needs exactly one entry point. If no trigger is active
     (uncontrolled with no defaultValue) the whole tablist would be
     unreachable, so the first enabled trigger takes the 0. */
  React.useEffect(() => {
    const root = ref.current;
    if (!root || root.querySelector('[data-state="active"]:not(:disabled)')) return;
    const first = root.querySelector('[role="tab"]:not(:disabled)');
    if (first) first.tabIndex = 0;
  }, [ctx && ctx.value]);

  return (
    <div ref={ref} role="tablist" aria-orientation="horizontal" data-slot="tabs-list" className={cx('hbx-tabs-list', `hbx-tabs-list--${variant}`, variant === 'rounded' && `hbx-tabs-list--bg-${background}`, variant === 'underlined' && `hbx-tabs-list--${width}`, className)} style={style} {...props}>
      {indicator.ready && <span aria-hidden="true" className={cx('hbx-tabs-indicator', `hbx-tabs-indicator--${variant}`)} data-settling={indicator.settling || undefined} data-instant={indicator.instant || undefined} style={variant === 'underlined' ? indicator.scaleStyle : indicator.style}></span>}
      {children}
    </div>
  );
}

/* Automatic activation: arrow keys move focus and select in one step. Panels
   here are cheap to render, and it keeps keyboard and pointer on the same
   mental model. Tab enters and leaves the tablist rather than walking it. */
function onTabKeyDown(e, setValue) {
  const keys = { ArrowLeft: -1, ArrowRight: 1, Home: 'first', End: 'last' };
  const dir = keys[e.key];
  if (dir === undefined) return;
  const list = e.currentTarget.closest('[role="tablist"]');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll('[role="tab"]')).filter((t) => !t.disabled);
  if (!tabs.length) return;
  const i = tabs.indexOf(e.currentTarget);
  const next = dir === 'first' ? tabs[0]
    : dir === 'last' ? tabs[tabs.length - 1]
      : tabs[(i + dir + tabs.length) % tabs.length];
  if (!next || next === e.currentTarget) { e.preventDefault(); return; }
  e.preventDefault();
  next.focus();
  setValue(next.getAttribute('data-value'), { instant: true });
}

function TabsTrigger({ value, disabled, className, style, children, ...props }) {
  const ctx = React.useContext(TabsCtx);
  const variant = ctx ? ctx.variant : 'rounded';
  const active = !!ctx && ctx.value === value;
  const base = ctx ? ctx.baseId : 'hbx-tabs';
  return (
    <button
      type="button"
      role="tab"
      id={`${base}-tab-${value}`}
      aria-selected={active}
      aria-controls={`${base}-panel-${value}`}
      tabIndex={active ? 0 : -1}
      data-slot="tabs-trigger"
      data-value={value}
      data-state={active ? 'active' : 'inactive'}
      disabled={disabled}
      className={cx('hbx-tabs-trigger', `hbx-tabs-trigger--${variant}`, className)}
      onClick={() => ctx && ctx.setValue(value)}
      onKeyDown={(e) => ctx && onTabKeyDown(e, ctx.setValue)}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}

/* No enter transition. A panel that fades in but is replaced instantly is a
   half-animation, and under arrow-key navigation it would flicker. */
function TabsContent({ value, className, style, children, ...props }) {
  const ctx = React.useContext(TabsCtx);
  if (!ctx || ctx.value !== value) return null;
  return <div role="tabpanel" id={`${ctx.baseId}-panel-${value}`} aria-labelledby={`${ctx.baseId}-tab-${value}`} tabIndex={0} data-slot="tabs-content" className={cx('hbx-tabs-content', className)} style={style} {...props}>{children}</div>;
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Content = TabsContent;

export { Tabs };
