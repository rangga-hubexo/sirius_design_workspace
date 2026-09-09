import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-badge-css', `
.hbx-badge{display:inline-flex;width:fit-content;flex-shrink:0;align-items:center;justify-content:center;gap:4px;overflow:hidden;border-radius:var(--radius-md);padding:4px 8px;font:var(--type-caption-medium);white-space:nowrap;border:1px solid transparent;box-sizing:border-box}
.hbx-badge svg{width:12px;height:12px;pointer-events:none;flex-shrink:0}
.hbx-badge--default{background:var(--primary);color:var(--primary-foreground)}
.hbx-badge--secondary{background:var(--secondary);color:var(--secondary-foreground)}
.hbx-badge--destructive{background:var(--destructive);color:var(--destructive-foreground)}
.hbx-badge--outline{border-color:var(--border);color:var(--foreground)}
.hbx-badge--information{background:var(--info);color:var(--info-foreground)}
.hbx-badge--warning{background:var(--warning);color:var(--warning-foreground)}
.hbx-badge--active{background:var(--active);color:var(--active-foreground)}
.hbx-badge--whiteBg{border-color:var(--border);background:var(--background);color:var(--foreground)}
`);

const VARIANTS = ['default', 'secondary', 'destructive', 'outline', 'information', 'warning', 'active', 'whiteBg'];

function Badge({ variant = 'default', children, style, className, ...props }) {
  const v = VARIANTS.includes(variant) ? variant : 'default';
  return <span data-slot="badge" className={cx(`hbx-badge hbx-badge--${v}`, className)} style={style} {...props}>{children}</span>;
}

export { Badge };
