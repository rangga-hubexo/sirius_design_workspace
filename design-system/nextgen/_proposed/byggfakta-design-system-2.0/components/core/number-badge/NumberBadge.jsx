import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-number-badge-css', `
.hbx-number-badge{display:inline-flex;height:20px;min-width:20px;flex-shrink:0;align-items:center;justify-content:center;border-radius:var(--radius-full);padding:0 4px;font:var(--type-caption-medium);font-variant-numeric:tabular-nums;box-sizing:border-box}
.hbx-number-badge--default{background:var(--primary);color:var(--primary-foreground)}
.hbx-number-badge--secondary{background:var(--tabs-background-dark);color:var(--muted-foreground)}
.hbx-number-badge--muted{background:var(--secondary);color:var(--secondary-foreground)}
.hbx-number-badge--success{background:var(--active);color:var(--secondary-foreground)}
.hbx-number-badge--active{background:var(--active);color:var(--active-foreground)}
`);

const VARIANTS = ['default', 'secondary', 'muted', 'success', 'active'];

function NumberBadge({ variant = 'default', children, style, className, ...props }) {
  const v = VARIANTS.includes(variant) ? variant : 'default';
  return <span data-slot="badge" className={cx(`hbx-number-badge hbx-number-badge--${v}`, className)} style={style} {...props}>{children}</span>;
}

export { NumberBadge };
