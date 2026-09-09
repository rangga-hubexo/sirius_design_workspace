import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-pill-css', `
.hbx-pill{display:inline-flex;width:fit-content;flex-shrink:0;align-items:center;justify-content:center;gap:4px;overflow:hidden;border-radius:var(--radius-full);border:1px solid transparent;padding:6px 10px;font:var(--type-caption-medium);white-space:nowrap;cursor:pointer;outline:none;box-sizing:border-box;transition:background-color 150ms,color 150ms,border-color 150ms}
.hbx-pill:focus-visible{box-shadow:var(--focus-ring)}
.hbx-pill svg{width:12px;height:12px;flex-shrink:0}
.hbx-pill--default{background:var(--primary);color:var(--primary-foreground)}
.hbx-pill--default:hover{background:var(--primary-hover);color:var(--secondary-foreground)}
.hbx-pill--secondary{border-color:transparent;background:var(--secondary);color:var(--secondary-foreground)}
.hbx-pill--secondary:hover{border-color:var(--border);background:var(--background)}
.hbx-pill--outline{border-color:var(--border);background:var(--background);color:var(--secondary-foreground)}
.hbx-pill--outline:hover{background:var(--accent)}
`);

const VARIANTS = ['default', 'secondary', 'outline'];

function Pill({ variant = 'default', children, style, className, type = 'button', ...props }) {
  const v = VARIANTS.includes(variant) ? variant : 'default';
  return <button type={type} data-slot="pill" className={cx(`hbx-pill hbx-pill--${v}`, className)} style={style} {...props}>{children}</button>;
}

export { Pill };
