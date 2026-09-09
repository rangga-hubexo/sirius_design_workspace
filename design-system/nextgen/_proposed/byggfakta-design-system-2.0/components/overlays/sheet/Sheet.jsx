import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { usePresence } from '../../shared/motion.js';

injectCSS('hbx-sheet-css', `
/* Transitions, not keyframes: closing then re-opening mid-flight reverses
   from the sheet's current position instead of jumping back off-screen. */
.hbx-sheet-overlay{position:fixed;inset:0;z-index:50;background:rgba(17,17,17,.5);opacity:1;transition:opacity var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-sheet-overlay{opacity:0}}
.hbx-sheet-overlay[data-state=closed]{opacity:0;transition-duration:var(--duration-exit)}
.hbx-sheet-content{position:fixed;z-index:51;display:flex;flex-direction:column;gap:16px;background:var(--background);box-shadow:var(--shadow-popover);box-sizing:border-box;transform:translate(0,0);transition:transform var(--duration-slide) var(--ease-out)}
.hbx-sheet-content[data-state=closed]{transition-duration:var(--duration-exit)}
.hbx-sheet-content--right{top:0;right:0;bottom:0;width:75%;max-width:384px;border-left:1px solid var(--border)}
.hbx-sheet-content--left{top:0;left:0;bottom:0;width:75%;max-width:384px;border-right:1px solid var(--border)}
.hbx-sheet-content--top{top:0;left:0;right:0;height:auto;border-bottom:1px solid var(--border)}
.hbx-sheet-content--bottom{bottom:0;left:0;right:0;height:auto;border-top:1px solid var(--border)}
@starting-style{
.hbx-sheet-content--right{transform:translateX(100%)}
.hbx-sheet-content--left{transform:translateX(-100%)}
.hbx-sheet-content--top{transform:translateY(-100%)}
.hbx-sheet-content--bottom{transform:translateY(100%)}
}
.hbx-sheet-content--right[data-state=closed]{transform:translateX(100%)}
.hbx-sheet-content--left[data-state=closed]{transform:translateX(-100%)}
.hbx-sheet-content--top[data-state=closed]{transform:translateY(-100%)}
.hbx-sheet-content--bottom[data-state=closed]{transform:translateY(100%)}
@media (prefers-reduced-motion:reduce){
.hbx-sheet-content{opacity:1;transition:opacity var(--duration-enter) var(--ease-out)}
.hbx-sheet-content--right,.hbx-sheet-content--left,.hbx-sheet-content--top,.hbx-sheet-content--bottom{transform:none}
@starting-style{.hbx-sheet-content--right,.hbx-sheet-content--left,.hbx-sheet-content--top,.hbx-sheet-content--bottom{transform:none;opacity:0}}
.hbx-sheet-content[data-state=closed]{opacity:0}
.hbx-sheet-content--right[data-state=closed],.hbx-sheet-content--left[data-state=closed],.hbx-sheet-content--top[data-state=closed],.hbx-sheet-content--bottom[data-state=closed]{transform:none}
}
.hbx-sheet-close{position:absolute;top:16px;right:16px;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:4px;border:0;background:none;color:var(--muted-foreground);cursor:pointer;opacity:.7}
.hbx-sheet-close{transition:opacity var(--duration-color) var(--ease-out),background-color var(--duration-color) var(--ease-out)}
@media (hover:hover) and (pointer:fine){.hbx-sheet-close:hover{opacity:1;background:var(--secondary)}}
.hbx-sheet-close svg{width:16px;height:16px}
.hbx-sheet-header{display:flex;flex-direction:column;gap:6px;padding:16px}
.hbx-sheet-footer{margin-top:auto;display:flex;flex-direction:column;gap:8px;padding:16px}
.hbx-sheet-title{font:var(--type-body-medium);color:var(--foreground);margin:0}
.hbx-sheet-description{font:var(--type-body-sm);color:var(--muted-foreground);margin:0}
`);

const SheetCtx = React.createContext(null);

function Sheet({ open, defaultOpen, onOpenChange, children }) {
  const [internal, setInternal] = React.useState(!!defaultOpen);
  const isControlled = open !== undefined;
  const current = isControlled ? open : internal;
  const setOpen = (v) => { if (!isControlled) setInternal(v); onOpenChange && onOpenChange(v); };
  return <SheetCtx.Provider value={{ open: current, setOpen }}>{children}</SheetCtx.Provider>;
}

function SheetTrigger({ children, asChild, ...props }) {
  const ctx = React.useContext(SheetCtx);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); ctx && ctx.setOpen(true); } });
  }
  return <button type="button" onClick={() => ctx && ctx.setOpen(true)} {...props}>{children}</button>;
}

function SheetClose({ asChild, children, ...props }) {
  const ctx = React.useContext(SheetCtx);
  const close = () => ctx && ctx.setOpen(false);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); close(); } });
  }
  return <button type="button" onClick={close} {...props}>{children}</button>;
}

function SheetContent({ side = 'right', className, style, children, ...props }) {
  const ctx = React.useContext(SheetCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return (
    <React.Fragment>
      <div className="hbx-sheet-overlay" data-state={state} onClick={() => ctx.setOpen(false)}></div>
      <div data-slot="sheet-content" data-state={state} className={cx('hbx-sheet-content', `hbx-sheet-content--${side}`, className)} style={style} {...props}>
        {children}
        <button type="button" className="hbx-sheet-close" aria-label="Close" onClick={() => ctx.setOpen(false)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </React.Fragment>
  );
}

function SheetHeader({ className, style, children, ...props }) { return <div className={cx('hbx-sheet-header', className)} style={style} {...props}>{children}</div>; }
function SheetFooter({ className, style, children, ...props }) { return <div className={cx('hbx-sheet-footer', className)} style={style} {...props}>{children}</div>; }
function SheetTitle({ className, style, children, ...props }) { return <h2 className={cx('hbx-sheet-title', className)} style={style} {...props}>{children}</h2>; }
function SheetDescription({ className, style, children, ...props }) { return <p className={cx('hbx-sheet-description', className)} style={style} {...props}>{children}</p>; }

Sheet.Trigger = SheetTrigger;
Sheet.Close = SheetClose;
Sheet.Content = SheetContent;
Sheet.Header = SheetHeader;
Sheet.Footer = SheetFooter;
Sheet.Title = SheetTitle;
Sheet.Description = SheetDescription;

export { Sheet };
