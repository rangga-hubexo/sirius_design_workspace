import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, usePresence } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-hover-card-css', `
.hbx-hover-card{position:relative;display:inline-flex}
.hbx-hover-card-content{position:absolute;z-index:50;top:calc(100% + 8px);width:256px;border-radius:10px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:16px;box-shadow:var(--shadow-popover);box-sizing:border-box}
.hbx-hover-card-content--start{left:0;transform-origin:top left}
.hbx-hover-card-content--center{left:50%;transform-origin:top center}
.hbx-hover-card-content--end{right:0;transform-origin:top right}
`);

const HoverCardCtx = React.createContext(null);

function HoverCard({ openDelay = 300, closeDelay = 150, children }) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef(null);
  const show = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(true), openDelay); };
  const hide = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(false), closeDelay); };
  return <HoverCardCtx.Provider value={{ open, show, hide }}><span className="hbx-hover-card" onMouseLeave={hide}>{children}</span></HoverCardCtx.Provider>;
}

function HoverCardTrigger({ asChild, children, ...props }) {
  const ctx = React.useContext(HoverCardCtx);
  const handlers = { onMouseEnter: () => ctx && ctx.show(), onFocus: () => ctx && ctx.show() };
  if (asChild && React.isValidElement(children)) return React.cloneElement(children, handlers);
  return <span {...handlers} {...props}>{children}</span>;
}

function HoverCardContent({ align = 'start', className, style, children, ...props }) {
  const ctx = React.useContext(HoverCardCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return <div onMouseEnter={() => ctx.show()} data-state={state} className={cx('hbx-hover-card-content', 'hbx-pop', align === 'center' && 'hbx-pop--cx', `hbx-hover-card-content--${align}`, className)} style={style} {...props}>{children}</div>;
}

HoverCard.Trigger = HoverCardTrigger;
HoverCard.Content = HoverCardContent;
export { HoverCard };
