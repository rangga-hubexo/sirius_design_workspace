import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, usePresence } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-context-menu-css', `
.hbx-context-menu-content{position:fixed;z-index:50;min-width:190px;max-height:320px;overflow-y:auto;border-radius:8px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:4px;box-shadow:var(--shadow-popover);box-sizing:border-box}
.hbx-context-menu-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 8px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;box-sizing:border-box}
.hbx-context-menu-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-context-menu-item--inset{padding-left:28px}
.hbx-context-menu-item[data-disabled=true]{pointer-events:none;opacity:.5}
.hbx-context-menu-item[data-variant=destructive]{color:var(--destructive)}
.hbx-context-menu-item[data-variant=destructive]:hover{background:color-mix(in oklab,var(--destructive) 12%,transparent)}
.hbx-context-menu-item svg{width:16px;height:16px;flex-shrink:0;color:var(--muted-foreground)}
.hbx-context-menu-item[data-variant=destructive] svg{color:var(--destructive)}
.hbx-context-menu-checkbox-item,.hbx-context-menu-radio-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 8px 6px 28px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;box-sizing:border-box}
.hbx-context-menu-checkbox-item:hover,.hbx-context-menu-radio-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-context-menu-item-indicator{position:absolute;left:8px;display:inline-flex;width:14px;height:14px;align-items:center;justify-content:center}
.hbx-context-menu-item-indicator svg{width:14px;height:14px}
.hbx-context-menu-label{padding:6px 8px;font-size:12px;font-weight:var(--font-weight-medium);color:var(--muted-foreground)}
.hbx-context-menu-separator{margin:4px 0;height:1px;background:var(--border)}
.hbx-context-menu-shortcut{margin-left:auto;font-size:11px;letter-spacing:.05em;color:var(--muted-foreground)}
.hbx-context-menu-sub{position:relative}
.hbx-context-menu-sub-trigger{justify-content:space-between}
.hbx-context-menu-sub-chevron{width:14px;height:14px;flex-shrink:0;color:var(--muted-foreground);margin-left:8px}
.hbx-context-menu-sub-content{position:absolute;left:100%;top:-4px;margin-left:2px;z-index:51}
.hbx-context-menu-content{transform-origin:top left}
`);

const ContextMenuCtx = React.createContext(null);
const ContextRadioCtx = React.createContext(null);
const ContextSubCtx = React.createContext(null);

function ContextMenu({ children }) {
  const [open, setOpen] = React.useState(false);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (contentRef.current && !contentRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return <ContextMenuCtx.Provider value={{ open, setOpen, pos, setPos, contentRef }}>{children}</ContextMenuCtx.Provider>;
}

function ContextMenuTrigger({ disabled, className, style, children, ...props }) {
  const ctx = React.useContext(ContextMenuCtx);
  const onContextMenu = (e) => {
    if (disabled || !ctx) return;
    e.preventDefault();
    ctx.setPos({ x: e.clientX, y: e.clientY });
    ctx.setOpen(true);
  };
  return <div className={className} style={style} onContextMenu={onContextMenu} {...props}>{children}</div>;
}

function ContextMenuContent({ className, style, children, ...props }) {
  const ctx = React.useContext(ContextMenuCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return (
    <div ref={ctx.contentRef} role="menu" data-state={state} className={cx('hbx-context-menu-content', 'hbx-pop', className)} style={{ left: ctx.pos.x, top: ctx.pos.y, ...style }} {...props}>
      {children}
    </div>
  );
}

function ContextMenuItem({ inset, variant = 'default', onClick, className, style, children, ...props }) {
  const ctx = React.useContext(ContextMenuCtx);
  return (
    <div role="menuitem" data-variant={variant} className={cx('hbx-context-menu-item', inset && 'hbx-context-menu-item--inset', className)} onClick={(e) => { onClick && onClick(e); ctx && ctx.setOpen(false); }} style={style} {...props}>
      {children}
    </div>
  );
}

function ContextMenuCheckboxItem({ checked, onCheckedChange, className, style, children, ...props }) {
  return (
    <div role="menuitemcheckbox" aria-checked={!!checked} className={cx('hbx-context-menu-checkbox-item', className)} onClick={() => onCheckedChange && onCheckedChange(!checked)} style={style} {...props}>
      {checked && <span className="hbx-context-menu-item-indicator"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span>}
      {children}
    </div>
  );
}

function ContextMenuRadioGroup({ value, onValueChange, children }) {
  return <ContextRadioCtx.Provider value={{ value, onValueChange }}>{children}</ContextRadioCtx.Provider>;
}

function ContextMenuRadioItem({ value, className, style, children, ...props }) {
  const ctx = React.useContext(ContextRadioCtx);
  const checked = !!ctx && ctx.value === value;
  return (
    <div role="menuitemradio" aria-checked={checked} className={cx('hbx-context-menu-radio-item', className)} onClick={() => ctx && ctx.onValueChange && ctx.onValueChange(value)} style={style} {...props}>
      {checked && <span className="hbx-context-menu-item-indicator"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"></circle></svg></span>}
      {children}
    </div>
  );
}

function ContextMenuLabel({ inset, className, style, children, ...props }) { return <div className={cx('hbx-context-menu-label', inset && 'hbx-context-menu-item--inset', className)} style={style} {...props}>{children}</div>; }
function ContextMenuSeparator({ className, style, ...props }) { return <div className={cx('hbx-context-menu-separator', className)} style={style} {...props} />; }
function ContextMenuGroup({ children, ...props }) { return <div role="group" {...props}>{children}</div>; }
function ContextMenuShortcut({ className, style, children, ...props }) { return <span className={cx('hbx-context-menu-shortcut', className)} style={style} {...props}>{children}</span>; }

function ContextMenuSub({ children }) {
  const [open, setOpen] = React.useState(false);
  return <div className="hbx-context-menu-sub" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}><ContextSubCtx.Provider value={{ open, setOpen }}>{children}</ContextSubCtx.Provider></div>;
}

function ContextMenuSubTrigger({ inset, className, style, children, ...props }) {
  const ctx = React.useContext(ContextSubCtx);
  return (
    <div role="menuitem" aria-haspopup="menu" aria-expanded={!!ctx && ctx.open} className={cx('hbx-context-menu-item', 'hbx-context-menu-sub-trigger', inset && 'hbx-context-menu-item--inset', className)} style={style} {...props}>
      {children}
      <svg className="hbx-context-menu-sub-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </div>
  );
}

function ContextMenuSubContent({ className, style, children, ...props }) {
  const ctx = React.useContext(ContextSubCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return <div role="menu" data-state={state} className={cx('hbx-context-menu-content', 'hbx-pop', 'hbx-context-menu-sub-content', className)} style={style} {...props}>{children}</div>;
}

ContextMenu.Trigger = ContextMenuTrigger;
ContextMenu.Content = ContextMenuContent;
ContextMenu.Item = ContextMenuItem;
ContextMenu.CheckboxItem = ContextMenuCheckboxItem;
ContextMenu.RadioGroup = ContextMenuRadioGroup;
ContextMenu.RadioItem = ContextMenuRadioItem;
ContextMenu.Label = ContextMenuLabel;
ContextMenu.Separator = ContextMenuSeparator;
ContextMenu.Group = ContextMenuGroup;
ContextMenu.Shortcut = ContextMenuShortcut;
ContextMenu.Sub = ContextMenuSub;
ContextMenu.SubTrigger = ContextMenuSubTrigger;
ContextMenu.SubContent = ContextMenuSubContent;

export { ContextMenu };
