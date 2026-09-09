import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-toggle-group-css', `
.hbx-toggle-group{display:inline-flex;border-radius:9999px;border:1px solid var(--border);overflow:hidden}
.hbx-toggle-group-item{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 14px;border:0;border-right:1px solid var(--border);background:transparent;color:var(--foreground);font:var(--type-body-sm-medium);cursor:pointer}
.hbx-toggle-group-item:last-child{border-right:0}
.hbx-toggle-group-item:hover{background:var(--accent)}
.hbx-toggle-group-item[data-state=on]{background:var(--secondary);color:var(--secondary-foreground)}
.hbx-toggle-group-item:disabled{cursor:not-allowed;opacity:.5}
.hbx-toggle-group-item svg,.hbx-toggle-group-item i{width:16px;height:16px}
`);

const ToggleGroupCtx = React.createContext(null);

function ToggleGroup({ type = 'single', value, defaultValue, onValueChange, className, style, children, ...props }) {
  const [internal, setInternal] = React.useState(defaultValue !== undefined ? defaultValue : (type === 'multiple' ? [] : undefined));
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const toggle = (v) => {
    let next;
    if (type === 'multiple') {
      const arr = Array.isArray(current) ? current : [];
      next = arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
    } else {
      next = current === v ? undefined : v;
    }
    if (!isControlled) setInternal(next);
    onValueChange && onValueChange(next);
  };
  const isOn = (v) => (type === 'multiple' ? Array.isArray(current) && current.includes(v) : current === v);
  return (
    <ToggleGroupCtx.Provider value={{ isOn, toggle }}>
      <div role="group" className={cx('hbx-toggle-group', className)} style={style} {...props}>{children}</div>
    </ToggleGroupCtx.Provider>
  );
}

function ToggleGroupItem({ value, disabled, children, className, style, ...props }) {
  const ctx = React.useContext(ToggleGroupCtx);
  const on = !!ctx && ctx.isOn(value);
  return (
    <button type="button" data-state={on ? 'on' : 'off'} disabled={disabled} className={cx('hbx-toggle-group-item', className)} onClick={() => ctx && ctx.toggle(value)} style={style} {...props}>
      {children}
    </button>
  );
}

ToggleGroup.Item = ToggleGroupItem;
export { ToggleGroup };
