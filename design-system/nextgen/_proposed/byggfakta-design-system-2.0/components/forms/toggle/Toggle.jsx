import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { useSlidingIndicator } from '../../shared/motion.js';

/* Shares `useSlidingIndicator` with Tabs — one measured marker implementation,
   not two. Toggle keeps --ease-spring/--duration-spring; it is the one springy
   thing in the product. Tabs deliberately uses --ease-out instead. */
injectCSS('hbx-toggle-css', `
.hbx-toggle{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:9999px;border:1px solid var(--border);padding:0}
.hbx-toggle-indicator{position:absolute;left:0;top:2px;bottom:2px;border-radius:9999px;background:var(--accent);transition:transform var(--duration-spring) var(--ease-spring),width var(--duration-spring) var(--ease-spring);z-index:0}
.hbx-toggle-indicator[data-settling=true]{transition:none}
@media (prefers-reduced-motion:reduce){.hbx-toggle-indicator{transition:transform var(--duration-fast) var(--ease-out),width var(--duration-fast) var(--ease-out)}}
.hbx-toggle-item{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:0;background:transparent;color:var(--muted-foreground);cursor:pointer;border-radius:9999px;outline:none;transition:color var(--duration-color) var(--ease-out)}
.hbx-toggle-item:focus-visible{box-shadow:var(--focus-ring)}
.hbx-toggle-item[data-state=on]{color:var(--accent-foreground)}
.hbx-toggle-item:active:not(:disabled):not([data-state=on]){color:var(--foreground);transition-duration:0ms}
.hbx-toggle-item:disabled{cursor:not-allowed;opacity:.5}
.hbx-toggle-item svg,.hbx-toggle-item i{width:16px;height:16px}
@media (hover:hover) and (pointer:fine){.hbx-toggle-item:hover{color:var(--foreground)}}
`);

const ToggleCtx = React.createContext(null);

function Toggle({ value, onValueChange, children, style, className, ...props }) {
  const rootRef = React.useRef(null);
  const indicator = useSlidingIndicator(rootRef, '[data-state="on"]', value, '--duration-spring');
  return (
    <ToggleCtx.Provider value={{ value, onValueChange }}>
      <div ref={rootRef} className={cx('hbx-toggle', className)} style={style} {...props}>
        {indicator.ready && <span aria-hidden="true" className="hbx-toggle-indicator" data-settling={indicator.settling || undefined} style={indicator.style}></span>}
        {children}
      </div>
    </ToggleCtx.Provider>
  );
}

function ToggleItem({ value, children, disabled, style, className, ...props }) {
  const ctx = React.useContext(ToggleCtx);
  const isOn = !!ctx && ctx.value === value;
  return (
    <button type="button" aria-pressed={isOn} data-state={isOn ? 'on' : 'off'} disabled={disabled} className={cx('hbx-toggle-item', className)} onClick={() => ctx && ctx.onValueChange && ctx.onValueChange(value)} style={style} {...props}>
      {children}
    </button>
  );
}

export { Toggle, ToggleItem };
