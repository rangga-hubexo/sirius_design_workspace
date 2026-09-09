import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-otp-css', `
.hbx-otp{display:inline-flex;align-items:center;gap:8px;position:relative}
.hbx-otp-slots{display:inline-flex;gap:8px}
.hbx-otp-group{display:inline-flex}
.hbx-otp-group .hbx-otp-slot{border-radius:0;border-right-width:0}
.hbx-otp-group .hbx-otp-slot:first-child{border-top-left-radius:8px;border-bottom-left-radius:8px}
.hbx-otp-group .hbx-otp-slot:last-child{border-top-right-radius:8px;border-bottom-right-radius:8px;border-right-width:1px}
.hbx-otp-slot{width:40px;height:44px;display:flex;align-items:center;justify-content:center;border:1px solid var(--input);border-radius:8px;background:var(--background);font:var(--type-body-sm-medium);font-size:18px;color:var(--foreground);box-sizing:border-box}
.hbx-otp-slot[data-active=true]{border-color:var(--ring);box-shadow:var(--focus-ring);position:relative;z-index:1}
.hbx-otp-hidden-input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:text;letter-spacing:100px}
.hbx-otp-caret{width:1px;height:20px;background:var(--foreground);animation:hbx-otp-blink 1s step-end infinite}
@keyframes hbx-otp-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.hbx-otp-caret{animation:none}}
`);

function InputOtp({ length = 6, value, onChange, groupSize, disabled, className, style, ...props }) {
  const [internal, setInternal] = React.useState('');
  const isControlled = value !== undefined;
  const current = (isControlled ? value : internal) || '';
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef(null);

  const setValue = (v) => {
    const next = v.replace(/[^0-9]/g, '').slice(0, length);
    if (!isControlled) setInternal(next);
    onChange && onChange(next);
  };

  const slots = Array.from({ length }, (_, i) => current[i] || '');
  const activeIndex = Math.min(current.length, length - 1);

  const renderSlots = (indices) => indices.map((i) => (
    <div key={i} className="hbx-otp-slot" data-active={focused && i === activeIndex ? 'true' : undefined}>
      {slots[i] || (focused && i === activeIndex ? <span className="hbx-otp-caret"></span> : '')}
    </div>
  ));

  const indices = Array.from({ length }, (_, i) => i);
  const groups = groupSize ? [indices.slice(0, groupSize), indices.slice(groupSize)] : [indices];

  return (
    <div className={cx('hbx-otp', className)} style={style} {...props}>
      <div className="hbx-otp-slots" onClick={() => inputRef.current && inputRef.current.focus()}>
        {groups.map((g, gi) => (
          <React.Fragment key={gi}>
            {gi > 0 && <span style={{ color: 'var(--muted-foreground)', display: 'flex', alignItems: 'center' }}>–</span>}
            <div className="hbx-otp-group">{renderSlots(g)}</div>
          </React.Fragment>
        ))}
      </div>
      <input
        ref={inputRef}
        className="hbx-otp-hidden-input"
        inputMode="numeric"
        autoComplete="one-time-code"
        disabled={disabled}
        value={current}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
}

export { InputOtp };
