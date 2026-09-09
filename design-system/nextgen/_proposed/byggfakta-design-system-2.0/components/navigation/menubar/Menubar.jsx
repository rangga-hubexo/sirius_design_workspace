import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-menubar-css', `
.hbx-menubar{display:flex;align-items:center;gap:2px;border:1px solid var(--border);border-radius:var(--radius-md);background:var(--background);padding:4px;box-sizing:border-box}
.hbx-menubar-menu{position:relative}
.hbx-menubar-trigger{display:inline-flex;align-items:center;border:0;background:none;border-radius:6px;padding:6px 12px;font:var(--type-body-sm-medium);color:var(--foreground);cursor:pointer}
.hbx-menubar-trigger:hover{background:var(--accent)}
.hbx-menubar-trigger[data-state=open]{background:var(--accent);color:var(--accent-foreground)}
.hbx-menubar-content{position:absolute;left:0;top:calc(100% + 6px);z-index:50;min-width:200px;max-height:320px;overflow-y:auto;border-radius:8px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);padding:4px;box-shadow:var(--shadow-popover);box-sizing:border-box}
.hbx-menubar-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 8px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;box-sizing:border-box}
.hbx-menubar-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-menubar-item--inset{padding-left:28px}
.hbx-menubar-item[data-disabled=true]{pointer-events:none;opacity:.5}
.hbx-menubar-item[data-variant=destructive]{color:var(--destructive)}
.hbx-menubar-item[data-variant=destructive]:hover{background:color-mix(in oklab,var(--destructive) 12%,transparent)}
.hbx-menubar-item svg{width:16px;height:16px;flex-shrink:0;color:var(--muted-foreground)}
.hbx-menubar-checkbox-item,.hbx-menubar-radio-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 8px 6px 28px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;box-sizing:border-box}
.hbx-menubar-checkbox-item:hover,.hbx-menubar-radio-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-menubar-item-indicator{position:absolute;left:8px;display:inline-flex;width:14px;height:14px;align-items:center;justify-content:center}
.hbx-menubar-item-indicator svg{width:14px;height:14px}
.hbx-menubar-label{padding:6px 8px;font-size:12px;font-weight:var(--font-weight-medium);color:var(--muted-foreground)}
.hbx-menubar-separator{margin:4px 0;height:1px;background:var(--border)}
.hbx-menubar-shortcut{margin-left:auto;font-size:11px;letter-spacing:.05em;color:var(--muted-foreground)}
.hbx-menubar-sub{position:relative}
.hbx-menubar-sub-trigger{justify-content:space-between}
.hbx-menubar-sub-chevron{width:14px;height:14px;flex-shrink:0;color:var(--muted-foreground);margin-left:8px}
.hbx-menubar-sub-content{left:100%;top:-4px;margin-left:2px}
`);

const MenubarCtx = React.createContext(null);
const MenubarMenuCtx = React.createContext(null);
const MenubarRadioCtx = React.createContext(null);
const MenubarSubCtx = React.createContext(null);

function Menubar({ className, style, children, ...props }) {
  const [activeId, setActiveId] = React.useState(null);
  const rootRef = React.useRef(null);

  React.useEffect(() => {
    if (activeId == null) return;
    const onDoc = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setActiveId(null); };
    const onKey = (e) => { if (e.key === 'Escape') setActiveId(null); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [activeId]);

  return (
    <div ref={rootRef} role="menubar" className={cx('hbx-menubar', className)} style={style} {...props}>
      <MenubarCtx.Provider value={{ activeId, setActiveId }}>{children}</MenubarCtx.Provider>
    </div>
  );
}

function MenubarMenu({ value, children }) {
  const id = React.useRef(value || Math.random().toString(36).slice(2)).current;
  const bar = React.useContext(MenubarCtx);
  const open = !!bar && bar.activeId === id;
  return <div className="hbx-menubar-menu"><MenubarMenuCtx.Provider value={{ id, open, bar }}>{children}</MenubarMenuCtx.Provider></div>;
}

function MenubarTrigger({ className, style, children, ...props }) {
  const m = React.useContext(MenubarMenuCtx);
  const onClick = () => { if (!m || !m.bar) return; m.bar.setActiveId(m.bar.activeId === m.id ? null : m.id); };
  const onMouseEnter = () => { if (!m || !m.bar) return; if (m.bar.activeId != null && m.bar.activeId !== m.id) m.bar.setActiveId(m.id); };
  return (
    <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={!!m && m.open} data-state={m && m.open ? 'open' : 'closed'} className={cx('hbx-menubar-trigger', className)} onClick={onClick} onMouseEnter={onMouseEnter} style={style} {...props}>
      {children}
    </button>
  );
}

function MenubarContent({ align = 'start', className, style, children, ...props }) {
  const m = React.useContext(MenubarMenuCtx);
  if (!m || !m.open) return null;
  return <div role="menu" className={cx('hbx-menubar-content', `hbx-menubar-content--${align}`, className)} style={style} {...props}>{children}</div>;
}

function MenubarItem({ inset, variant = 'default', onClick, className, style, children, ...props }) {
  const m = React.useContext(MenubarMenuCtx);
  return (
    <div role="menuitem" data-variant={variant} className={cx('hbx-menubar-item', inset && 'hbx-menubar-item--inset', className)} onClick={(e) => { onClick && onClick(e); m && m.bar && m.bar.setActiveId(null); }} style={style} {...props}>
      {children}
    </div>
  );
}

function MenubarCheckboxItem({ checked, onCheckedChange, className, style, children, ...props }) {
  return (
    <div role="menuitemcheckbox" aria-checked={!!checked} className={cx('hbx-menubar-checkbox-item', className)} onClick={() => onCheckedChange && onCheckedChange(!checked)} style={style} {...props}>
      {checked && <span className="hbx-menubar-item-indicator"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span>}
      {children}
    </div>
  );
}

function MenubarRadioGroup({ value, onValueChange, children }) {
  return <MenubarRadioCtx.Provider value={{ value, onValueChange }}>{children}</MenubarRadioCtx.Provider>;
}

function MenubarRadioItem({ value, className, style, children, ...props }) {
  const ctx = React.useContext(MenubarRadioCtx);
  const checked = !!ctx && ctx.value === value;
  return (
    <div role="menuitemradio" aria-checked={checked} className={cx('hbx-menubar-radio-item', className)} onClick={() => ctx && ctx.onValueChange && ctx.onValueChange(value)} style={style} {...props}>
      {checked && <span className="hbx-menubar-item-indicator"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="5"></circle></svg></span>}
      {children}
    </div>
  );
}

function MenubarLabel({ inset, className, style, children, ...props }) { return <div className={cx('hbx-menubar-label', inset && 'hbx-menubar-item--inset', className)} style={style} {...props}>{children}</div>; }
function MenubarSeparator({ className, style, ...props }) { return <div className={cx('hbx-menubar-separator', className)} style={style} {...props} />; }
function MenubarGroup({ children, ...props }) { return <div role="group" {...props}>{children}</div>; }
function MenubarShortcut({ className, style, children, ...props }) { return <span className={cx('hbx-menubar-shortcut', className)} style={style} {...props}>{children}</span>; }

function MenubarSub({ children }) {
  const [open, setOpen] = React.useState(false);
  return <div className="hbx-menubar-sub" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}><MenubarSubCtx.Provider value={{ open, setOpen }}>{children}</MenubarSubCtx.Provider></div>;
}

function MenubarSubTrigger({ inset, className, style, children, ...props }) {
  const ctx = React.useContext(MenubarSubCtx);
  return (
    <div role="menuitem" aria-haspopup="menu" aria-expanded={!!ctx && ctx.open} className={cx('hbx-menubar-item', 'hbx-menubar-sub-trigger', inset && 'hbx-menubar-item--inset', className)} style={style} {...props}>
      {children}
      <svg className="hbx-menubar-sub-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
    </div>
  );
}

function MenubarSubContent({ className, style, children, ...props }) {
  const ctx = React.useContext(MenubarSubCtx);
  if (!ctx || !ctx.open) return null;
  return <div role="menu" className={cx('hbx-menubar-content', 'hbx-menubar-sub-content', className)} style={style} {...props}>{children}</div>;
}

Menubar.Menu = MenubarMenu;
Menubar.Trigger = MenubarTrigger;
Menubar.Content = MenubarContent;
Menubar.Item = MenubarItem;
Menubar.CheckboxItem = MenubarCheckboxItem;
Menubar.RadioGroup = MenubarRadioGroup;
Menubar.RadioItem = MenubarRadioItem;
Menubar.Label = MenubarLabel;
Menubar.Separator = MenubarSeparator;
Menubar.Group = MenubarGroup;
Menubar.Shortcut = MenubarShortcut;
Menubar.Sub = MenubarSub;
Menubar.SubTrigger = MenubarSubTrigger;
Menubar.SubContent = MenubarSubContent;

export { Menubar };
