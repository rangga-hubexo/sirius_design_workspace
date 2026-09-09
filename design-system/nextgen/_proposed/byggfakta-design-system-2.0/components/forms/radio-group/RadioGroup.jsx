import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-radio-css', `
.hbx-radio-group{display:grid;gap:12px}
.hbx-radio{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex-shrink:0;border-radius:9999px;border:1px solid var(--input);background:var(--background);box-shadow:var(--shadow-xs);cursor:pointer;outline:none;padding:0;transition:border-color 150ms,box-shadow 150ms}
.hbx-radio:focus-visible{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-radio:disabled{cursor:not-allowed;opacity:.5}
.hbx-radio-dot{width:8px;height:8px;border-radius:9999px;background:var(--primary)}
`);

const RadioGroupContext = React.createContext(null);

function RadioGroup({ value, defaultValue, onValueChange, disabled, children, style, className, ...props }) {
  const [internal, setInternal] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const setValue = (v) => {
    if (!isControlled) setInternal(v);
    onValueChange && onValueChange(v);
  };
  return (
    <RadioGroupContext.Provider value={{ value: current, setValue, disabled }}>
      <div role="radiogroup" className={cx('hbx-radio-group', className)} style={style} {...props}>{children}</div>
    </RadioGroupContext.Provider>
  );
}

function RadioGroupItem({ value, disabled, style, className, ...props }) {
  const ctx = React.useContext(RadioGroupContext);
  const checked = !!ctx && ctx.value === value;
  const isDisabled = disabled || (ctx && ctx.disabled);
  return (
    <button type="button" role="radio" aria-checked={checked} disabled={isDisabled} className={cx('hbx-radio', className)} onClick={() => ctx && !isDisabled && ctx.setValue(value)} style={style} {...props}>
      {checked && <span className="hbx-radio-dot"></span>}
    </button>
  );
}

RadioGroup.Item = RadioGroupItem;
export { RadioGroup };
