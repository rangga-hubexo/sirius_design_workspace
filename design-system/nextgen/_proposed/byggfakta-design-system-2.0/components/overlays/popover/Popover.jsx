import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, usePresence } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-popover-css', `
.hbx-popover{position:relative;display:inline-block}
.hbx-popover-content{position:absolute;z-index:50;top:calc(100% + 4px);width:288px;border-radius:8px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:16px;box-shadow:var(--shadow-popover);box-sizing:border-box}
.hbx-popover-content--start{left:0;transform-origin:top left}
.hbx-popover-content--center{left:50%;transform-origin:top center}
.hbx-popover-content--end{right:0;transform-origin:top right}
`);

const PopoverCtx = React.createContext(null);

function Popover({ open, defaultOpen, onOpenChange, children }) {
  const [internal, setInternal] = React.useState(!!defaultOpen);
  const isControlled = open !== undefined;
  const current = isControlled ? open : internal;
  const rootRef = React.useRef(null);
  const setOpen = (v) => { if (!isControlled) setInternal(v); onOpenChange && onOpenChange(v); };

  React.useEffect(() => {
    if (!current) return;
    const onDoc = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [current]);

  return (
    <PopoverCtx.Provider value={{ open: current, setOpen }}>
      <div ref={rootRef} className="hbx-popover">{children}</div>
    </PopoverCtx.Provider>
  );
}

function PopoverTrigger({ asChild, children, ...props }) {
  const ctx = React.useContext(PopoverCtx);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); ctx && ctx.setOpen(!ctx.open); } });
  }
  return <button type="button" onClick={() => ctx && ctx.setOpen(!ctx.open)} {...props}>{children}</button>;
}

function PopoverContent({ align = 'center', className, style, children, ...props }) {
  const ctx = React.useContext(PopoverCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return <div data-slot="popover-content" data-state={state} className={cx('hbx-popover-content', 'hbx-pop', align === 'center' && 'hbx-pop--cx', `hbx-popover-content--${align}`, className)} style={style} {...props}>{children}</div>;
}

function PopoverAnchor({ children, ...props }) { return <span {...props}>{children}</span>; }

Popover.Trigger = PopoverTrigger;
Popover.Content = PopoverContent;
Popover.Anchor = PopoverAnchor;

export { Popover };
