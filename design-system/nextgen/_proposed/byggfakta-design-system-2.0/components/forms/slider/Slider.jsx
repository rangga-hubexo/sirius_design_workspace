import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-slider-css', `
.hbx-slider{position:relative;display:flex;align-items:center;width:100%;height:16px;touch-action:none}
.hbx-slider-track{position:relative;flex-grow:1;height:6px;border-radius:9999px;background:var(--muted)}
.hbx-slider-range{position:absolute;top:0;left:0;height:100%;border-radius:9999px;background:var(--primary)}
.hbx-slider-thumb{position:absolute;top:50%;width:16px;height:16px;border-radius:9999px;border:1px solid var(--primary);background:#fff;box-shadow:var(--shadow-sm);transform:translate(-50%,-50%);transition:box-shadow var(--duration-color) var(--ease-out);pointer-events:none}
.hbx-slider:hover .hbx-slider-thumb,.hbx-slider:focus-within .hbx-slider-thumb{box-shadow:0 0 0 4px rgba(11,36,14,.15)}
.hbx-slider-input{position:absolute;inset:0;width:100%;margin:0;opacity:0;cursor:pointer;z-index:1}
.hbx-slider[data-disabled=true]{opacity:.5}
.hbx-slider[data-disabled=true] .hbx-slider-input{cursor:not-allowed}
`);

function Slider({ min = 0, max = 100, step = 1, value, defaultValue, onValueChange, disabled, style, className, ...props }) {
  const isControlled = Array.isArray(value);
  const [internal, setInternal] = React.useState(Array.isArray(defaultValue) ? defaultValue[0] : min);
  const current = isControlled ? value[0] : internal;
  const pct = ((current - min) / (max - min)) * 100;
  const handleChange = (e) => {
    const v = Number(e.target.value);
    if (!isControlled) setInternal(v);
    onValueChange && onValueChange([v]);
  };
  return (
    <span className={cx('hbx-slider', className)} data-disabled={disabled || undefined} style={style}>
      <span className="hbx-slider-track">
        <span className="hbx-slider-range" style={{ width: pct + '%' }}></span>
        <span className="hbx-slider-thumb" style={{ left: pct + '%' }}></span>
      </span>
      <input className="hbx-slider-input" type="range" min={min} max={max} step={step} value={current} disabled={disabled} onChange={handleChange} {...props} />
    </span>
  );
}

export { Slider };
