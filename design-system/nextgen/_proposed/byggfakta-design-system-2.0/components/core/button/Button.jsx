import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { injectMotion } from '../../shared/motion.js';

injectMotion();

injectCSS('hbx-button-css', `
.hbx-btn{position:relative;display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;gap:8px;border-radius:9999px;font:var(--type-button);white-space:nowrap;border:1px solid transparent;background:none;cursor:pointer;outline:none;box-sizing:border-box;transition:background-color var(--duration-color) var(--ease-out),color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out),box-shadow var(--duration-color) var(--ease-out),transform var(--duration-release) var(--ease-out)}
.hbx-btn:active:not(:disabled):not([data-loading=true]){transform:scale(var(--press-scale));transition-duration:var(--duration-press)}
.hbx-btn:focus-visible{border-color:var(--ring);box-shadow:var(--focus-ring)}
.hbx-btn:disabled{cursor:not-allowed;background:var(--disabled)!important;color:var(--disabled-foreground)!important;border-color:transparent!important;transform:none}
.hbx-btn[data-loading=true]{cursor:not-allowed}
.hbx-btn svg,.hbx-btn i{width:16px;height:16px;flex-shrink:0;pointer-events:none}
.hbx-btn--default{background:var(--primary);color:var(--primary-foreground)}
.hbx-btn--default:hover:not(:disabled){background:var(--primary-hover);color:var(--secondary-foreground)}
.hbx-btn--destructive{background:var(--destructive);color:var(--destructive-foreground)}
.hbx-btn--destructive:hover:not(:disabled){background:var(--destructive-hover);color:var(--destructive-hover-foreground)}
.hbx-btn--destructive:focus-visible{box-shadow:var(--focus-ring-destructive)}
.hbx-btn--secondary{background:var(--background);color:var(--secondary-foreground);border-color:var(--border)}
.hbx-btn--secondary:hover:not(:disabled){background:var(--secondary)}
.hbx-btn--ghost{background:transparent;color:var(--secondary-foreground)}
.hbx-btn--ghost:hover:not(:disabled){background:var(--accent)}
.hbx-btn--link{background:transparent;color:var(--secondary-foreground);padding:0!important;height:auto!important;text-underline-offset:4px}
@media (hover:hover) and (pointer:fine){.hbx-btn--link:hover:not(:disabled){text-decoration:underline}}
.hbx-btn--select{background:var(--background);color:var(--secondary-foreground);border-color:var(--border)}
.hbx-btn--select:hover:not(:disabled){background:var(--secondary);border-color:transparent}
.hbx-btn--select[data-selected=true]{background:var(--select);border-color:transparent}
.hbx-btn--select[data-selected=true]:hover:not(:disabled){background:var(--secondary)}
.hbx-btn--select svg{fill:none}
.hbx-btn--select:hover:not(:disabled) svg,.hbx-btn--select[data-selected=true] svg{fill:var(--primary)}
.hbx-btn--nude{background:transparent;color:inherit;height:auto!important;width:auto!important;padding:0!important}
.hbx-btn--sz-default{height:36px;padding:0 16px}
.hbx-btn--sz-default.hbx-btn--has-icon{padding:0 12px}
.hbx-btn--sz-sm{height:32px;padding:0 12px;gap:6px;font-size:12px}
.hbx-btn--sz-icon{height:36px;width:36px;padding:0}
.hbx-spinner{width:16px;height:16px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:hbx-spin var(--spin-duration) linear infinite;flex-shrink:0}
@media (prefers-reduced-motion:reduce){.hbx-btn:active:not(:disabled):not([data-loading=true]){transform:none}}
`);

const VARIANTS = ['default', 'destructive', 'secondary', 'ghost', 'link', 'select', 'nude'];
const SIZES = ['default', 'sm', 'icon'];

function Button({ variant = 'default', size = 'default', loading = false, disabled = false, isSelected, icon, children, onClick, type = 'button', style, className, ...props }) {
  const v = VARIANTS.includes(variant) ? variant : 'default';
  const s = SIZES.includes(size) ? size : 'default';
  const cls = `hbx-btn hbx-btn--${v} hbx-btn--sz-${s}${icon && s === 'default' ? ' hbx-btn--has-icon' : ''}`;
  return (
    <button
      type={type}
      className={cx(cls, className)}
      data-loading={loading || undefined}
      data-selected={variant === 'select' ? !!isSelected : undefined}
      disabled={disabled || loading}
      aria-disabled={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : onClick}
      style={style}
      {...props}
    >
      {loading && <span className="hbx-spinner" aria-hidden="true"></span>}
      {!loading && icon}
      {children}
    </button>
  );
}

export { Button };
