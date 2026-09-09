import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-checkbox-css', `
.hbx-checkbox{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex-shrink:0;border-radius:4px;border:1px solid var(--input);background:var(--background);box-shadow:var(--shadow-xs);cursor:pointer;outline:none;padding:0;transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out),box-shadow var(--duration-color) var(--ease-out)}
.hbx-checkbox:focus-visible{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-checkbox[data-state=checked],.hbx-checkbox[data-state=indeterminate]{background:var(--primary);border-color:var(--primary);color:var(--primary-foreground)}
.hbx-checkbox:disabled{cursor:not-allowed;opacity:.5}
.hbx-checkbox svg{width:14px;height:14px;display:block}
`);

function CheckIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
}
function DashIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
}

function Checkbox({ checked, defaultChecked, onCheckedChange, disabled, style, className, ...props }) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const value = isControlled ? checked : internal;
  const state = value === 'indeterminate' ? 'indeterminate' : value ? 'checked' : 'unchecked';
  const toggle = () => {
    if (disabled) return;
    const next = value === 'indeterminate' ? true : !value;
    if (!isControlled) setInternal(next);
    onCheckedChange && onCheckedChange(next);
  };
  return (
    <button type="button" role="checkbox" aria-checked={value === 'indeterminate' ? 'mixed' : !!value} data-state={state} disabled={disabled} className={cx('hbx-checkbox', className)} onClick={toggle} style={style} {...props}>
      {state === 'checked' && <CheckIcon />}
      {state === 'indeterminate' && <DashIcon />}
    </button>
  );
}

export { Checkbox };
