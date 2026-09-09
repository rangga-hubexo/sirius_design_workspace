import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, usePresence } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-dropdown-css', `
.hbx-dropdown{position:relative;display:inline-block}
.hbx-dropdown-content{position:absolute;z-index:50;top:calc(100% + 4px);min-width:180px;max-height:320px;overflow-y:auto;border-radius:8px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:4px;box-shadow:var(--shadow-popover);box-sizing:border-box}
.hbx-dropdown-content{transform-origin:top left}
.hbx-dropdown-content--start{left:0}
.hbx-dropdown-content--end{transform-origin:top right}
.hbx-dropdown-content--end{right:0}
.hbx-dropdown-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 8px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;box-sizing:border-box}
.hbx-dropdown-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-dropdown-item--inset{padding-left:28px}
.hbx-dropdown-item[data-disabled=true]{pointer-events:none;opacity:.5}
.hbx-dropdown-item[data-variant=destructive]{color:var(--destructive)}
.hbx-dropdown-item[data-variant=destructive]:hover{background:color-mix(in oklab,var(--destructive) 12%,transparent)}
.hbx-dropdown-item svg{width:16px;height:16px;flex-shrink:0;color:var(--muted-foreground)}
.hbx-dropdown-item[data-variant=destructive] svg{color:var(--destructive)}
.hbx-dropdown-checkbox-item,.hbx-dropdown-radio-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 8px 6px 28px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;box-sizing:border-box}
.hbx-dropdown-checkbox-item:hover,.hbx-dropdown-radio-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-dropdown-item-indicator{position:absolute;left:8px;display:inline-flex;width:14px;height:14px;align-items:center;justify-content:center}
.hbx-dropdown-item-indicator svg{width:14px;height:14px}
.hbx-dropdown-label{padding:6px 8px;font-size:12px;font-weight:var(--font-weight-medium);color:var(--muted-foreground)}
.hbx-dropdown-separator{margin:4px 0;height:1px;background:var(--border)}
.hbx-dropdown-shortcut{margin-left:auto;font-size:11px;letter-spacing:.05em;color:var(--muted-foreground)}
.hbx-dropdown-sub{position:relative}
.hbx-dropdown-sub-trigger{justify-content:space-between}
.hbx-dropdown-sub-chevron{width:14px;height:14px;flex-shrink:0;color:var(--muted-foreground);margin-left:8px}
.hbx-dropdown-sub-content{left:100%;top:-4px;margin-left:2px}
`);

const DropdownMenuCtx = React.createContext(null);
const DropdownRadioCtx = React.createContext(null);
const DropdownSubCtx = React.createContext(null);

function DropdownMenu({ open, defaultOpen, onOpenChange, children }) {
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
    <DropdownMenuCtx.Provider value={{ open: current, setOpen }}>
      <div ref={rootRef} className="hbx-dropdown">{children}</div>
    </DropdownMenuCtx.Provider>
  );
}

function DropdownMenuTrigger({ asChild, children, ...props }) {
  const ctx = React.useContext(DropdownMenuCtx);
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: (e) => { children.props.onClick && children.props.onClick(e); ctx && ctx.setOpen(!ctx.open); } });
  }
  return <button type="button" onClick={() => ctx && ctx.setOpen(!ctx.open)} {...props}>{children}</button>;
}

function DropdownMenuContent({ align = 'start', className, style, children, ...props }) {
  const ctx = React.useContext(DropdownMenuCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return <div role="menu" data-state={state} className={cx('hbx-dropdown-content', 'hbx-pop', `hbx-dropdown-content--${align}`, className)} style={style} {...props}>{children}</div>;
}

function DropdownMenuItem({ inset, variant = 'default', onClick, className, style, children, ...props }) {
  const ctx = React.useContext(DropdownMenuCtx);
  return (
    <div role="menuitem" data-variant={variant} className={cx('hbx-dropdown-item', inset && 'hbx-dropdown-item--inset', className)} onClick={(e) => { onClick && onClick(e); ctx && ctx.setOpen(false); }} style={style} {...props}>
      {children}
    </div>
  );
}

function DropdownMenuCheckboxItem({ checked, onCheckedChange, className, style, children, ...props }) {
  return (
    <div role="menuitemcheckbox" aria-checked={!!checked} className={cx('hbx-dropdown-checkbox-item', className)} onClick={() => onCheckedChange && onCheckedChange(!checked)} style={style} {...props}>
      {checked && <span className="hbx-dropdown-item-indicator"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span>}
      {children}
    </div>
  );
}

function DropdownMenuRadioGroup({ value, onValueChange, children }) {
  return <DropdownRadioCtx.Provider value={{ value, onValueChange }}>{children}</DropdownRadioCtx.Provider>;
}

function DropdownMenuRadioItem({ value, className, style, children, ...props }) {
  const ctx = React.useContext(DropdownRadioCtx);
  const checked = !!ctx && ctx.value === value;
  return (
    <div role="menuitemradio" aria-checked={checked} className={cx('hbx-dropdown-radio-item', className)} onClick={() => ctx && ctx.onValueChange && ctx.onValueChange(value)} style={style} {...props}>
      {checked && <span className="hbx-dropdown-item-indicator"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"></circle></svg></span>}
      {children}
    </div>
  );
}

function DropdownMenuSub({ children }) {
  const [open, setOpen] = React.useState(false);
  return <div className="hbx-dropdown-sub" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}><DropdownSubCtx.Provider value={{ open, setOpen }}>{children}</DropdownSubCtx.Provider></div>;
}

function DropdownMenuSubTrigger({ inset, className, style, children, ...props }) {
  const ctx = React.useContext(DropdownSubCtx);
  return (
    <div role="menuitem" aria-haspopup="menu" aria-expanded={!!ctx && ctx.open} className={cx('hbx-dropdown-item', 'hbx-dropdown-sub-trigger', inset && 'hbx-dropdown-item--inset', className)} style={style} {...props}>
      {children}
      <svg className="hbx-dropdown-sub-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </div>
  );
}

function DropdownMenuSubContent({ className, style, children, ...props }) {
  const ctx = React.useContext(DropdownSubCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return <div role="menu" data-state={state} className={cx('hbx-dropdown-content', 'hbx-pop', 'hbx-dropdown-sub-content', className)} style={style} {...props}>{children}</div>;
}

function DropdownMenuLabel({ inset, className, style, children, ...props }) { return <div className={cx('hbx-dropdown-label', inset && 'hbx-dropdown-item--inset', className)} style={style} {...props}>{children}</div>; }
function DropdownMenuSeparator({ className, style, ...props }) { return <div className={cx('hbx-dropdown-separator', className)} style={style} {...props} />; }
function DropdownMenuGroup({ children, ...props }) { return <div role="group" {...props}>{children}</div>; }
function DropdownMenuShortcut({ className, style, children, ...props }) { return <span className={cx('hbx-dropdown-shortcut', className)} style={style} {...props}>{children}</span>; }

DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.CheckboxItem = DropdownMenuCheckboxItem;
DropdownMenu.RadioGroup = DropdownMenuRadioGroup;
DropdownMenu.RadioItem = DropdownMenuRadioItem;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Separator = DropdownMenuSeparator;
DropdownMenu.Group = DropdownMenuGroup;
DropdownMenu.Shortcut = DropdownMenuShortcut;
DropdownMenu.Sub = DropdownMenuSub;
DropdownMenu.SubTrigger = DropdownMenuSubTrigger;
DropdownMenu.SubContent = DropdownMenuSubContent;

export { DropdownMenu };
