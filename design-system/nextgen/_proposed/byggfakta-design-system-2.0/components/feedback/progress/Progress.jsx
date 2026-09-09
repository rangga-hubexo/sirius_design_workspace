import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-progress-css', `
.hbx-progress-track{position:relative;height:8px;width:100%;overflow:hidden;border-radius:9999px;background:var(--muted);box-sizing:border-box}
.hbx-progress-indicator{height:100%;width:100%;border-radius:9999px;transform-origin:left center;transition:transform var(--duration-enter) var(--ease-out)}
.hbx-progress-indicator--default{background:var(--chart-green-6)}
.hbx-progress-indicator--secondary{background:var(--chart-green-1)}
.hbx-progress-indicator--information{background:var(--chart-blue-3)}
`);

const VARIANTS = ['default', 'secondary', 'information'];

function Progress({ value = 0, variant = 'default', className, style, ...props }) {
  const v = VARIANTS.includes(variant) ? variant : 'default';
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} data-slot="progress" className={cx('hbx-progress-track', className)} style={style} {...props}>
      <div className={cx('hbx-progress-indicator', `hbx-progress-indicator--${v}`)} style={{ transform: `scaleX(${pct / 100})` }}></div>
    </div>
  );
}

export { Progress };
