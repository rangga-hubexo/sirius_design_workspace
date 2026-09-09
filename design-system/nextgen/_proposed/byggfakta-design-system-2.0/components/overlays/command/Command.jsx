import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Dialog } from '../dialog/Dialog.jsx';

injectCSS('hbx-command-css', `
.hbx-command{display:flex;flex-direction:column;width:100%;overflow:hidden;border-radius:var(--radius-md);background:var(--popover);color:var(--popover-foreground);box-sizing:border-box}
.hbx-command-input-wrap{display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--border);padding:0 12px;flex-shrink:0}
.hbx-command-search-icon{width:16px;height:16px;flex-shrink:0;color:var(--muted-foreground)}
.hbx-command-input{flex:1;height:44px;border:0;background:none;outline:none;font:var(--type-body-sm);color:var(--foreground)}
.hbx-command-input::placeholder{color:var(--muted-foreground)}
.hbx-command-list{max-height:300px;overflow-y:auto;padding:4px}
.hbx-command-empty{padding:24px 8px;text-align:center;font:var(--type-body-sm);color:var(--muted-foreground)}
.hbx-command-group-heading{padding:6px 8px;font-size:12px;font-weight:var(--font-weight-medium);color:var(--muted-foreground)}
.hbx-command-item{display:flex;align-items:center;gap:8px;border-radius:6px;padding:6px 8px;font:var(--type-body-sm);color:var(--foreground);cursor:pointer}
.hbx-command-item:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-command-item svg{width:16px;height:16px;color:var(--muted-foreground);flex-shrink:0}
.hbx-command-separator{margin:4px 0;height:1px;background:var(--border)}
.hbx-command-shortcut{margin-left:auto;font-size:11px;letter-spacing:.05em;color:var(--muted-foreground)}
`);

const CommandCtx = React.createContext(null);

function Command({ className, style, children, ...props }) {
  const [search, setSearch] = React.useState('');
  const [matchCount, setMatchCount] = React.useState(null);
  const registry = React.useRef(new Map());
  const recompute = () => setMatchCount(Array.from(registry.current.values()).filter(Boolean).length);
  const report = React.useCallback((id, matches) => { registry.current.set(id, matches); recompute(); }, []);
  const unregister = React.useCallback((id) => { registry.current.delete(id); recompute(); }, []);
  return (
    <CommandCtx.Provider value={{ search, setSearch, report, unregister, matchCount }}>
      <div data-slot="command" className={cx('hbx-command', className)} style={style} {...props}>{children}</div>
    </CommandCtx.Provider>
  );
}

function CommandInput({ placeholder = 'Type a command or search...', className, style, ...props }) {
  const ctx = React.useContext(CommandCtx);
  return (
    <div className="hbx-command-input-wrap">
      <svg className="hbx-command-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      <input className={cx('hbx-command-input', className)} placeholder={placeholder} value={ctx ? ctx.search : ''} onChange={(e) => ctx && ctx.setSearch(e.target.value)} style={style} {...props} />
    </div>
  );
}

function CommandList({ className, style, children, ...props }) { return <div className={cx('hbx-command-list', className)} style={style} {...props}>{children}</div>; }

function CommandEmpty({ className, style, children, ...props }) {
  const ctx = React.useContext(CommandCtx);
  if (!ctx || ctx.matchCount !== 0) return null;
  return <div className={cx('hbx-command-empty', className)} style={style} {...props}>{children}</div>;
}

function CommandGroup({ heading, className, style, children, ...props }) {
  return (
    <div className={className} style={style} {...props}>
      {heading && <div className="hbx-command-group-heading">{heading}</div>}
      {children}
    </div>
  );
}

function CommandItem({ value, onSelect, className, style, children, ...props }) {
  const ctx = React.useContext(CommandCtx);
  const idRef = React.useRef(Math.random().toString(36).slice(2));
  const label = value || (typeof children === 'string' ? children : '');
  const matches = !ctx || !ctx.search || String(label).toLowerCase().includes(ctx.search.toLowerCase());
  React.useEffect(() => {
    if (ctx) ctx.report(idRef.current, matches);
    return () => ctx && ctx.unregister(idRef.current);
  }, [matches]);
  if (!matches) return null;
  return <div role="option" className={cx('hbx-command-item', className)} onClick={() => onSelect && onSelect(value)} style={style} {...props}>{children}</div>;
}

function CommandSeparator({ className, style, ...props }) { return <div className={cx('hbx-command-separator', className)} style={style} {...props} />; }
function CommandShortcut({ className, style, children, ...props }) { return <span className={cx('hbx-command-shortcut', className)} style={style} {...props}>{children}</span>; }

function CommandDialog({ open, onOpenChange, defaultOpen, children }) {
  return (
    <Dialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Dialog.Content showCloseButton={false} style={{ padding: 0, maxWidth: 560, overflow: 'hidden' }}>
        <Command>{children}</Command>
      </Dialog.Content>
    </Dialog>
  );
}

Command.Input = CommandInput;
Command.List = CommandList;
Command.Empty = CommandEmpty;
Command.Group = CommandGroup;
Command.Item = CommandItem;
Command.Separator = CommandSeparator;
Command.Shortcut = CommandShortcut;
Command.Dialog = CommandDialog;

export { Command };
