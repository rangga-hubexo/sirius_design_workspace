import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { usePresence } from '../../shared/motion.js';

injectCSS('hbx-dialog-css', `
/* Transitions, not keyframes — see Sheet. Modals stay centre-origin. */
.hbx-dialog-overlay{position:fixed;inset:0;z-index:50;background:rgba(17,17,17,.5);opacity:1;transition:opacity var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-dialog-overlay{opacity:0}}
.hbx-dialog-overlay[data-state=closed]{opacity:0;transition-duration:var(--duration-exit)}
.hbx-dialog-content{position:fixed;top:50%;left:50%;z-index:51;display:flex;flex-direction:column;gap:16px;width:calc(100% - 32px);max-width:480px;border-radius:var(--radius-xl);border:1px solid var(--border);background:var(--background);padding:24px;box-shadow:var(--shadow-popover);box-sizing:border-box;opacity:1;transform:translate(-50%,-50%) scale(1);transition:opacity var(--duration-enter) var(--ease-out),transform var(--duration-enter) var(--ease-out)}
@starting-style{.hbx-dialog-content{opacity:0;transform:translate(-50%,-50%) scale(.95)}}
.hbx-dialog-content[data-state=closed]{opacity:0;transform:translate(-50%,-50%) scale(.97);transition-duration:var(--duration-exit)}
@media (prefers-reduced-motion:reduce){
.hbx-dialog-content,.hbx-dialog-content[data-state=closed]{transform:translate(-50%,-50%)}
@starting-style{.hbx-dialog-content{transform:translate(-50%,-50%)}}
}
.hbx-dialog-close{position:absolute;top:16px;right:16px;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:4px;border:0;background:none;color:var(--muted-foreground);cursor:pointer;opacity:.7;transition:opacity var(--duration-color) var(--ease-out),background-color var(--duration-color) var(--ease-out)}
@media (hover:hover) and (pointer:fine){.hbx-dialog-close:hover{opacity:1;background:var(--secondary)}}
.hbx-dialog-close svg{width:16px;height:16px}
.hbx-dialog-header{display:flex;flex-direction:column;gap:8px}
.hbx-dialog-footer{display:flex;flex-direction:column-reverse;gap:8px}
.hbx-dialog-title{font-size:18px;line-height:1;font-weight:var(--font-weight-medium);color:var(--foreground);margin:0}
.hbx-dialog-description{font:var(--type-body-sm);color:var(--muted-foreground);margin:0}
@media (min-width:640px){.hbx-dialog-footer{flex-direction:row;justify-content:flex-end}}
`);

const DialogCtx = React.createContext(null);

function Dialog({ open, defaultOpen, onOpenChange, children }) {
  const [internal, setInternal] = React.useState(!!defaultOpen);
  const isControlled = open !== undefined;
  const current = isControlled ? open : internal;
  const setOpen = (v) => { if (!isControlled) setInternal(v); onOpenChange && onOpenChange(v); };
  return <DialogCtx.Provider value={{ open: current, setOpen }}>{children}</DialogCtx.Provider>;
}

function DialogTrigger({ asChild, children, ...props }) {
  const ctx = React.useContext(DialogCtx);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); ctx && ctx.setOpen(true); } });
  }
  return <button type="button" onClick={() => ctx && ctx.setOpen(true)} {...props}>{children}</button>;
}

/* `asChild` hands the close behaviour to the child element instead of adding a
   button around it — wrapping a Button in a bare <button> stacked UA chrome
   (2px outset border, grey fill) on top of the styled one. */
function DialogClose({ asChild, children, ...props }) {
  const ctx = React.useContext(DialogCtx);
  const close = (e) => { if (e && e.defaultPrevented) return; ctx && ctx.setOpen(false); };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (e) => { children.props.onClick && children.props.onClick(e); close(e); },
    });
  }
  return <button type="button" onClick={close} {...props}>{children}</button>;
}

function DialogContent({ showCloseButton = true, className, style, children, ...props }) {
  const ctx = React.useContext(DialogCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return (
    <React.Fragment>
      <div className="hbx-dialog-overlay" data-state={state} onClick={() => ctx.setOpen(false)}></div>
      <div data-slot="dialog-content" data-state={state} role="dialog" aria-modal="true" className={cx('hbx-dialog-content', className)} style={style} {...props}>
        {children}
        {showCloseButton && (
          <button type="button" className="hbx-dialog-close" aria-label="Close" onClick={() => ctx.setOpen(false)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        )}
      </div>
    </React.Fragment>
  );
}

function DialogHeader({ className, style, children, ...props }) { return <div className={cx('hbx-dialog-header', className)} style={style} {...props}>{children}</div>; }
function DialogFooter({ className, style, children, ...props }) { return <div className={cx('hbx-dialog-footer', className)} style={style} {...props}>{children}</div>; }
function DialogTitle({ className, style, children, ...props }) { return <h2 className={cx('hbx-dialog-title', className)} style={style} {...props}>{children}</h2>; }
function DialogDescription({ className, style, children, ...props }) { return <p className={cx('hbx-dialog-description', className)} style={style} {...props}>{children}</p>; }

Dialog.Trigger = DialogTrigger;
Dialog.Close = DialogClose;
Dialog.Content = DialogContent;
Dialog.Header = DialogHeader;
Dialog.Footer = DialogFooter;
Dialog.Title = DialogTitle;
Dialog.Description = DialogDescription;

export { Dialog };
