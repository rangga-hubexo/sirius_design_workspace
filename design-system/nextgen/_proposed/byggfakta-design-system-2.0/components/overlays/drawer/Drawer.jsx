import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { usePresence } from '../../shared/motion.js';

injectCSS('hbx-drawer-css', `
/* Transitions, not keyframes — see Sheet. */
.hbx-drawer-overlay{position:fixed;inset:0;z-index:50;background:rgba(17,17,17,.5);opacity:1;transition:opacity var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-drawer-overlay{opacity:0}}
.hbx-drawer-overlay[data-state=closed]{opacity:0;transition-duration:var(--duration-exit)}
.hbx-drawer-content{position:fixed;left:0;right:0;bottom:0;z-index:51;display:flex;flex-direction:column;max-height:80vh;border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl);border:1px solid var(--border);border-bottom:0;background:var(--background);box-shadow:var(--shadow-popover);box-sizing:border-box;transform:translateY(0);transition:transform var(--duration-slide) var(--ease-out)}
@starting-style{.hbx-drawer-content{transform:translateY(100%)}}
.hbx-drawer-content[data-state=closed]{transform:translateY(100%);transition-duration:var(--duration-exit)}
@media (prefers-reduced-motion:reduce){
.hbx-drawer-content{opacity:1;transform:none;transition:opacity var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-drawer-content{opacity:0;transform:none}}
.hbx-drawer-content[data-state=closed]{opacity:0;transform:none}
}
.hbx-drawer-handle{margin:12px auto 0;width:100px;height:8px;flex-shrink:0;border-radius:var(--radius-full);background:var(--accent)}
.hbx-drawer-header{display:flex;flex-direction:column;gap:4px;padding:16px;text-align:center}
.hbx-drawer-footer{margin-top:auto;display:flex;flex-direction:column;gap:8px;padding:16px}
.hbx-drawer-title{font:var(--type-body-medium);color:var(--foreground);margin:0}
.hbx-drawer-description{font:var(--type-body-sm);color:var(--muted-foreground);margin:0}
`);

const DrawerCtx = React.createContext(null);

function Drawer({ open, defaultOpen, onOpenChange, children }) {
  const [internal, setInternal] = React.useState(!!defaultOpen);
  const isControlled = open !== undefined;
  const current = isControlled ? open : internal;
  const setOpen = (v) => { if (!isControlled) setInternal(v); onOpenChange && onOpenChange(v); };
  return <DrawerCtx.Provider value={{ open: current, setOpen }}>{children}</DrawerCtx.Provider>;
}

function DrawerTrigger({ children, asChild, ...props }) {
  const ctx = React.useContext(DrawerCtx);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); ctx && ctx.setOpen(true); } });
  }
  return <button type="button" onClick={() => ctx && ctx.setOpen(true)} {...props}>{children}</button>;
}

function DrawerClose({ asChild, children, ...props }) {
  const ctx = React.useContext(DrawerCtx);
  const close = () => ctx && ctx.setOpen(false);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); close(); } });
  }
  return <button type="button" onClick={close} {...props}>{children}</button>;
}

function DrawerContent({ className, style, children, ...props }) {
  const ctx = React.useContext(DrawerCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return (
    <React.Fragment>
      <div className="hbx-drawer-overlay" data-state={state} onClick={() => ctx.setOpen(false)}></div>
      <div data-slot="drawer-content" data-state={state} className={cx('hbx-drawer-content', className)} style={style} {...props}>
        <div className="hbx-drawer-handle"></div>
        {children}
      </div>
    </React.Fragment>
  );
}

function DrawerHeader({ className, style, children, ...props }) { return <div className={cx('hbx-drawer-header', className)} style={style} {...props}>{children}</div>; }
function DrawerFooter({ className, style, children, ...props }) { return <div className={cx('hbx-drawer-footer', className)} style={style} {...props}>{children}</div>; }
function DrawerTitle({ className, style, children, ...props }) { return <h2 className={cx('hbx-drawer-title', className)} style={style} {...props}>{children}</h2>; }
function DrawerDescription({ className, style, children, ...props }) { return <p className={cx('hbx-drawer-description', className)} style={style} {...props}>{children}</p>; }

Drawer.Trigger = DrawerTrigger;
Drawer.Close = DrawerClose;
Drawer.Content = DrawerContent;
Drawer.Header = DrawerHeader;
Drawer.Footer = DrawerFooter;
Drawer.Title = DrawerTitle;
Drawer.Description = DrawerDescription;

export { Drawer };
