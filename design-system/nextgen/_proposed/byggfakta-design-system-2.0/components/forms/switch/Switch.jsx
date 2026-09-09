import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-switch-css', `
.hbx-switch{position:relative;display:inline-flex;align-items:center;width:32px;height:1.15rem;padding:0;border-radius:9999px;border:1px solid transparent;background:var(--input);cursor:pointer;outline:none;box-shadow:var(--shadow-xs);transition:background-color var(--duration-color) var(--ease-out);flex-shrink:0;box-sizing:border-box}
.hbx-switch:focus-visible{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-switch[data-state=checked]{background:var(--success)}
.hbx-switch:disabled{cursor:not-allowed;opacity:.5}
.hbx-switch-thumb{pointer-events:none;display:block;width:16px;height:16px;border-radius:9999px;background:var(--background);transition:transform var(--duration-fast) var(--ease-out);transform:translateX(0)}
.hbx-switch[data-state=checked] .hbx-switch-thumb{transform:translateX(calc(100% - 2px))}
`);

function Switch({ checked, defaultChecked, onCheckedChange, disabled, style, className, ...props }) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const value = isControlled ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (!isControlled) setInternal(!value);
    onCheckedChange && onCheckedChange(!value);
  };
  return (
    <button type="button" role="switch" aria-checked={!!value} data-state={value ? 'checked' : 'unchecked'} disabled={disabled} className={cx('hbx-switch', className)} onClick={toggle} style={style} {...props}>
      <span className="hbx-switch-thumb"></span>
    </button>
  );
}

export { Switch };
