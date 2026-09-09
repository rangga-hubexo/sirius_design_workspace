import * as React from 'react';
import { cx } from '../../shared/style-utils.js';
import { Progress } from '../../feedback/progress/Progress.jsx';

/* Label, count, bar — the "share of X" row. Fixed 62px so a stack of them
   reads as one rhythm regardless of whether a count is present, and the
   divider is an inset box-shadow rather than a border so it does not add to
   that height. Set `divider={false}` on the last row. */
function MetricRow({ label, count, value = 0, variant, divider = true, className, style, ...props }) {
  return (
    <div data-slot="metric-row" className={cx('hbx-metric-row', className)} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: 62, fontFamily: 'var(--font-sans)', color: 'var(--foreground)', boxShadow: divider ? 'inset 0 -1px 0 0 var(--border)' : undefined, ...style }} {...props}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 7 }}>
        <span style={{ font: 'var(--type-body-medium)' }}>{label}</span>
        <span style={{ font: 'var(--type-body-sm)' }}>{count}</span>
      </div>
      <Progress value={value} variant={variant} />
    </div>
  );
}

export { MetricRow };
