import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, usePresence } from '../../shared/motion.js';

injectMotion();

/* Positioned from the trigger's rect and portalled to <body>, so a tooltip
   survives any clipping ancestor — the collapsed sidebar rail is
   `overflow:hidden` by design and used to cut its own tooltips in half.
   Four sides, each flipping to its opposite when the viewport edge is closer
   than the content. */
injectCSS('hbx-tooltip-css', `
.hbx-tooltip{position:relative;display:inline-flex}
.hbx-tooltip-content{position:fixed;z-index:70;width:max-content;max-width:220px;border-radius:6px;background:var(--primary);color:var(--primary-foreground);padding:6px 10px;font:var(--type-caption-medium);text-align:center;box-shadow:var(--shadow-sm);pointer-events:none}
.hbx-tooltip-content[data-align=left]{text-align:left}
.hbx-tooltip-content[data-align=right]{text-align:right}
.hbx-tooltip-content[data-side=top]{transform-origin:bottom center}
.hbx-tooltip-content[data-side=bottom]{transform-origin:top center}
.hbx-tooltip-content[data-side=right]{transform-origin:left center}
.hbx-tooltip-content[data-side=left]{transform-origin:right center}
.hbx-tooltip-arrow{position:absolute;width:0;height:0}
.hbx-tooltip-content[data-side=top] .hbx-tooltip-arrow{left:50%;top:100%;transform:translateX(-50%);border-left:7px solid transparent;border-right:7px solid transparent;border-top:7px solid var(--primary);margin-top:-1px}
.hbx-tooltip-content[data-side=bottom] .hbx-tooltip-arrow{left:50%;bottom:100%;transform:translateX(-50%);border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:7px solid var(--primary);margin-bottom:-1px}
.hbx-tooltip-content[data-side=right] .hbx-tooltip-arrow{top:50%;right:100%;transform:translateY(-50%);border-top:7px solid transparent;border-bottom:7px solid transparent;border-right:7px solid var(--primary);margin-right:-1px}
.hbx-tooltip-content[data-side=left] .hbx-tooltip-arrow{top:50%;left:100%;transform:translateY(-50%);border-top:7px solid transparent;border-bottom:7px solid transparent;border-left:7px solid var(--primary);margin-left:-1px}
`);

const TooltipCtx = React.createContext(null);
const TooltipGroupCtx = React.createContext(null);
const GAP = 8;
const EDGE = 4;

/* Wrap a set of tooltips to share one open delay: with a non-zero delay the
   first needs the full wait, but sweeping to a neighbour within the skip
   window opens instantly instead of re-arming the timer. Both default to 0 —
   a tooltip reveals on hover with no wait unless a consumer asks for one. */
function TooltipProvider({ delayDuration = 0, skipDelayDuration = 0, children }) {
  const lastClose = React.useRef(0);
  const value = React.useMemo(() => ({ delayDuration, skipDelayDuration, lastClose }), [delayDuration, skipDelayDuration]);
  return <TooltipGroupCtx.Provider value={value}>{children}</TooltipGroupCtx.Provider>;
}

function Tooltip({ defaultOpen, delayDuration, disabled, children }) {
  const group = React.useContext(TooltipGroupCtx);
  const delay = delayDuration != null ? delayDuration : (group ? group.delayDuration : 0);
  const [open, setOpenState] = React.useState(!!defaultOpen);
  const anchorRef = React.useRef(null);
  const timer = React.useRef(null);
  const id = React.useMemo(() => 'hbx-tt-' + Math.random().toString(36).slice(2, 8), []);

  const clear = () => { if (timer.current) { window.clearTimeout(timer.current); timer.current = null; } };
  const setOpen = React.useCallback((v) => {
    clear();
    if (!v) {
      setOpenState(false);
      if (group) group.lastClose.current = Date.now();
      return;
    }
    if (disabled) return;
    const skip = group && Date.now() - group.lastClose.current < group.skipDelayDuration;
    if (delay <= 0 || skip) setOpenState(true);
    else timer.current = window.setTimeout(() => setOpenState(true), delay);
  }, [delay, disabled, group]);

  React.useEffect(() => clear, []);
  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = () => setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown, true);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown, true); };
  }, [open, setOpen]);

  return (
    <TooltipCtx.Provider value={{ open, setOpen, anchorRef, id }}>
      <span ref={anchorRef} className="hbx-tooltip">{children}</span>
    </TooltipCtx.Provider>
  );
}

/* Opens on hover and on :focus-visible only — tabbing through a form should
   not spray tooltips, but keyboard focus on the target must still show one. */
function TooltipTrigger({ asChild, children, ...props }) {
  const ctx = React.useContext(TooltipCtx);
  const set = (v) => ctx && ctx.setOpen(v);
  const handlers = {
    onMouseEnter: () => set(true),
    onMouseLeave: () => set(false),
    onFocus: (e) => { const t = e.currentTarget; if (!t.matches || t.matches(':focus-visible')) set(true); },
    onBlur: () => set(false),
  };
  if (asChild && React.isValidElement(children)) {
    const child = children;
    const chain = (own, mine) => (e) => { own && own(e); mine(e); };
    const described = child.props['aria-label'] || child.props['aria-labelledby'] ? undefined : (ctx && ctx.open ? ctx.id : undefined);
    return React.cloneElement(child, {
      onMouseEnter: chain(child.props.onMouseEnter, handlers.onMouseEnter),
      onMouseLeave: chain(child.props.onMouseLeave, handlers.onMouseLeave),
      onFocus: chain(child.props.onFocus, handlers.onFocus),
      onBlur: chain(child.props.onBlur, handlers.onBlur),
      'aria-describedby': child.props['aria-describedby'] || described,
    });
  }
  return <span {...handlers} {...props}>{children}</span>;
}

function TooltipContent({ side = 'top', align = 'center', className, style, children, ...props }) {
  const ctx = React.useContext(TooltipCtx);
  const open = !!(ctx && ctx.open);
  const { mounted, state } = usePresence(open);
  const ref = React.useRef(null);
  const [placed, setPlaced] = React.useState(null);

  React.useEffect(() => {
    if (!mounted || !ctx) return undefined;
    const place = () => {
      const anchor = ctx.anchorRef.current;
      if (!anchor) return;
      const a = anchor.getBoundingClientRect();
      const c = ref.current ? ref.current.getBoundingClientRect() : { width: 220, height: 32 };
      const vw = window.innerWidth, vh = window.innerHeight;
      let s = side;
      if (s === 'right' && a.right + GAP + c.width > vw - EDGE) s = 'left';
      else if (s === 'left' && a.left - GAP - c.width < EDGE) s = 'right';
      else if (s === 'top' && a.top - GAP - c.height < EDGE) s = 'bottom';
      else if (s === 'bottom' && a.bottom + GAP + c.height > vh - EDGE) s = 'top';
      const pos = {};
      if (s === 'top') { pos.left = a.left + a.width / 2; pos.bottom = vh - a.top + GAP; }
      else if (s === 'bottom') { pos.left = a.left + a.width / 2; pos.top = a.bottom + GAP; }
      else if (s === 'right') { pos.left = a.right + GAP; pos.top = a.top + a.height / 2; }
      else { pos.right = vw - a.left + GAP; pos.top = a.top + a.height / 2; }
      setPlaced({ side: s, pos });
    };
    place();
    window.addEventListener('scroll', place, true);
    window.addEventListener('resize', place);
    return () => { window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); };
  }, [mounted, side, ctx]);

  if (!ctx || !mounted) return null;
  const resolved = placed ? placed.side : side;
  const axis = resolved === 'left' || resolved === 'right' ? 'hbx-pop--cy' : 'hbx-pop--cx';
  const node = (
    <span
      ref={ref}
      role="tooltip"
      id={ctx.id}
      data-side={resolved}
      data-align={align}
      data-state={state}
      className={cx('hbx-tooltip-content', 'hbx-pop', axis, className)}
      style={{ ...(placed ? placed.pos : { left: -9999, top: -9999 }), visibility: placed ? undefined : 'hidden', ...style }}
      {...props}
    >
      {children}
      <span className="hbx-tooltip-arrow"></span>
    </span>
  );
  const RD = typeof window !== 'undefined' ? window.ReactDOM : null;
  return RD && RD.createPortal ? RD.createPortal(node, document.body) : node;
}

Tooltip.Provider = TooltipProvider;
Tooltip.Trigger = TooltipTrigger;
Tooltip.Content = TooltipContent;

export { Tooltip };
