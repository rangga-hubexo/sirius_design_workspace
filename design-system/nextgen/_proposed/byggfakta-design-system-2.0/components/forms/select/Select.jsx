import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion, usePresence } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-select-css', `
.hbx-select{position:relative;display:inline-block}
.hbx-select-trigger{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-width:160px;height:36px;border-radius:8px;border:1px solid var(--input);background:var(--background);padding:0 12px;font:var(--type-body-sm);color:var(--foreground);box-shadow:var(--shadow-xs);cursor:pointer;outline:none;transition:border-color 150ms,box-shadow 150ms;box-sizing:border-box}
.hbx-select-trigger[data-size=sm]{height:32px}
.hbx-select-trigger:hover{background:var(--accent);color:var(--accent-foreground)}
.hbx-select-trigger:focus-visible{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-select-trigger[data-placeholder=true]{color:var(--muted-foreground)}
.hbx-select-trigger:disabled{cursor:not-allowed;opacity:.5}
.hbx-select-trigger svg{width:16px;height:16px;flex-shrink:0;color:var(--muted-foreground);transition:transform var(--duration-fast) var(--ease-out)}
.hbx-select-trigger[data-state=open] svg{transform:rotate(180deg)}
.hbx-select-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;text-align:left}
.hbx-select-content{position:absolute;z-index:50;top:calc(100% + 4px);left:0;min-width:100%;max-height:300px;overflow-y:auto;border-radius:8px;border:1px solid var(--border);background:var(--popover);color:var(--popover-foreground);box-shadow:var(--shadow-popover);padding:4px;box-sizing:border-box}
.hbx-select-content{transform-origin:top center}
.hbx-select-label{padding:6px 8px;font-size:12px;color:var(--muted-foreground)}
.hbx-select-item{position:relative;display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;border-radius:6px;padding:6px 28px 6px 8px;font:var(--type-body-sm);color:var(--foreground);text-align:left;cursor:pointer;white-space:nowrap;box-sizing:border-box}
.hbx-select-item:hover,.hbx-select-item:focus{background:var(--accent);color:var(--accent-foreground);outline:none}
.hbx-select-item[data-disabled=true]{pointer-events:none;opacity:.5}
.hbx-select-item svg{position:absolute;right:8px;width:14px;height:14px}
`);

const SelectCtx = React.createContext(null);

function collectLabels(node, map) {
  if (node === null || node === undefined || typeof node === 'boolean') return;
  if (Array.isArray(node)) { node.forEach((n) => collectLabels(n, map)); return; }
  if (React.isValidElement(node)) {
    if (node.type === SelectItem) map[node.props.value] = node.props.children;
    else if (node.props && node.props.children) collectLabels(node.props.children, map);
  }
}

function Select({ value, defaultValue, defaultOpen, onValueChange, disabled, children }) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  const [internal, setInternal] = React.useState(defaultValue);
  const rootRef = React.useRef(null);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const labelMap = React.useMemo(() => { const m = {}; collectLabels(children, m); return m; }, [children]);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const setValue = (v) => {
    if (!isControlled) setInternal(v);
    onValueChange && onValueChange(v);
    setOpen(false);
  };

  return (
    <SelectCtx.Provider value={{ open, setOpen, value: current, setValue, disabled, label: labelMap[current] }}>
      <div ref={rootRef} className="hbx-select">{children}</div>
    </SelectCtx.Provider>
  );
}

function SelectTrigger({ size = 'default', children, style, className, ...props }) {
  const ctx = React.useContext(SelectCtx);
  return (
    <button type="button" className={cx('hbx-select-trigger', className)} data-size={size} data-state={ctx && ctx.open ? 'open' : 'closed'} data-placeholder={ctx && !ctx.value ? 'true' : undefined} disabled={ctx && ctx.disabled} onClick={() => ctx && ctx.setOpen(!ctx.open)} style={style} {...props}>
      {children}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    </button>
  );
}

function SelectValue({ placeholder }) {
  const ctx = React.useContext(SelectCtx);
  return <span className="hbx-select-value">{(ctx && ctx.label) || placeholder || ''}</span>;
}

function SelectContent({ children, style, className, ...props }) {
  const ctx = React.useContext(SelectCtx);
  const { mounted, state } = usePresence(!!(ctx && ctx.open));
  if (!ctx || !mounted) return null;
  return <div data-state={state} className={cx('hbx-select-content', 'hbx-pop', className)} style={style} {...props}>{children}</div>;
}

function SelectGroup({ children, ...props }) { return <div {...props}>{children}</div>; }
function SelectLabel({ children, style, className, ...props }) { return <div className={cx('hbx-select-label', className)} style={style} {...props}>{children}</div>; }

function SelectItem({ value, disabled, children, style, className, ...props }) {
  const ctx = React.useContext(SelectCtx);
  const isSelected = !!ctx && ctx.value === value;
  return (
    <div
      role="option"
      aria-selected={isSelected}
      data-disabled={disabled || undefined}
      className={cx('hbx-select-item', className)}
      tabIndex={disabled ? undefined : 0}
      onClick={() => !disabled && ctx && ctx.setValue(value)}
      onKeyDown={(e) => { if (!disabled && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ctx && ctx.setValue(value); } }}
      style={style}
      {...props}
    >
      {children}
      {isSelected && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
    </div>
  );
}

Select.Trigger = SelectTrigger;
Select.Value = SelectValue;
Select.Content = SelectContent;
Select.Group = SelectGroup;
Select.Label = SelectLabel;
Select.Item = SelectItem;

export { Select };
