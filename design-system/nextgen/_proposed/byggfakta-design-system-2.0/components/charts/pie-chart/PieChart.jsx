import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-piechart-css', `
.hbx-piechart{display:flex;flex-direction:column;align-items:center;gap:16px}
.hbx-piechart-plot{position:relative}
.hbx-piechart-slice{cursor:default;transition:opacity var(--duration-color) var(--ease-out)}
.hbx-piechart-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none;text-align:center}
.hbx-piechart-center-value{font:var(--type-h1);color:var(--foreground)}
.hbx-piechart-center-caption{font:var(--type-caption);color:var(--muted-foreground)}
.hbx-piechart-tooltip{position:absolute;z-index:10;pointer-events:none;background:var(--popover);color:var(--popover-foreground);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow-popover);padding:8px 10px;font:var(--type-caption);min-width:120px;transform:translate(-50%,-50%)}
.hbx-piechart-tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hbx-piechart-tooltip-name{display:flex;align-items:center;gap:6px;color:var(--muted-foreground)}
.hbx-piechart-tooltip-value{font-weight:var(--font-weight-medium);color:var(--foreground)}
.hbx-piechart-swatch{width:8px;height:8px;border-radius:2px;flex-shrink:0}
.hbx-piechart-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px}
.hbx-piechart-legend-item{display:flex;align-items:center;gap:6px;font:var(--type-caption);color:var(--foreground)}
.hbx-piechart-legend-dot{width:8px;height:8px;border-radius:9999px;flex-shrink:0}
`);

// Default series colors: steps of the green ramp only (tokens/charts.css), ordered for contrast between neighbours.
const DEFAULT_COLORS = ['var(--chart-green-2)', 'var(--chart-green-5)', 'var(--chart-green-1)', 'var(--chart-green-3)', 'var(--chart-green-6)'];
function colorAt(d, i) { return d.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]; }

function polar(px, py, r, angle) { return [px + r * Math.sin(angle), py - r * Math.cos(angle)]; }
function annulusPath(px, py, outerR, innerR, start, end) {
  const largeArc = end - start > Math.PI ? 1 : 0;
  const [x1, y1] = polar(px, py, outerR, start);
  const [x2, y2] = polar(px, py, outerR, end);
  if (innerR <= 0) return `M${px},${py} L${x1},${y1} A${outerR},${outerR} 0 ${largeArc} 1 ${x2},${y2} Z`;
  const [x3, y3] = polar(px, py, innerR, end);
  const [x4, y4] = polar(px, py, innerR, start);
  return `M${x1},${y1} A${outerR},${outerR} 0 ${largeArc} 1 ${x2},${y2} L${x3},${y3} A${innerR},${innerR} 0 ${largeArc} 0 ${x4},${y4} Z`;
}

function PieChart({
  data,
  size = 240,
  donut = true,
  innerRadiusRatio = 0.62,
  showLegend = true,
  showLabel,
  labelCaption = 'Total',
  showTooltip = true,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
  ...props
}) {
  const [activeIndex, setActiveIndex] = React.useState(null);
  const total = data ? data.reduce((sum, d) => sum + (Number(d.value) || 0), 0) : 0;

  if (!data || !data.length || total <= 0) {
    return <div className={cx('hbx-piechart', className)} style={{ height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)', font: 'var(--type-body-sm)', ...style }} {...props}>No data yet</div>;
  }

  const centerX = size / 2, centerY = size / 2;
  const outerR = size / 2 - 6;
  const innerR = donut ? outerR * innerRadiusRatio : 0;
  const gap = data.length > 1 ? 0.025 : 0;
  const nonZero = data.filter((d) => (Number(d.value) || 0) > 0).length;

  let cursor = -Math.PI;
  const slices = data.map((d, i) => {
    const v = Number(d.value) || 0;
    const span = (v / total) * Math.PI * 2;
    const start = cursor;
    const end = cursor + span;
    cursor = end;
    const g = nonZero > 1 ? gap : 0;
    const s = start + g / 2;
    const e = Math.max(s + 0.0001, end - g / 2);
    return { d, i, start: s, end: e, value: v, pct: v / total };
  });

  const centerValue = typeof showLabel === 'string' || typeof showLabel === 'number' ? showLabel : valueFormatter(total);
  const active = activeIndex != null ? slices[activeIndex] : null;
  const tooltipPos = active ? polar(centerX, centerY, (outerR + innerR) / 2 + 4, (active.start + active.end) / 2) : null;
  const clampedTooltip = tooltipPos ? [Math.min(size - 55, Math.max(55, tooltipPos[0])), Math.min(size - 16, Math.max(16, tooltipPos[1]))] : null;

  return (
    <div className={cx('hbx-piechart', className)} style={style} {...props}>
      <div className="hbx-piechart-plot" style={{ width: size, height: size }}>
        <svg width={size} height={size} onMouseLeave={() => setActiveIndex(null)}>
          {slices.map(({ d, i, start, end }) => {
            const isActive = activeIndex === i;
            const r = isActive ? outerR + 5 : outerR;
            return (
              <path
                key={d.key || i}
                className="hbx-piechart-slice"
                d={annulusPath(centerX, centerY, r, innerR, start, end)}
                fill={colorAt(d, i)}
                opacity={activeIndex == null || isActive ? 1 : 0.5}
                onMouseEnter={() => showTooltip && setActiveIndex(i)}
              />
            );
          })}
        </svg>
        {donut && showLabel !== false && (
          <div className="hbx-piechart-center">
            <span className="hbx-piechart-center-value">{active ? valueFormatter(active.value) : centerValue}</span>
            <span className="hbx-piechart-center-caption">{active ? active.d.label : labelCaption}</span>
          </div>
        )}
        {showTooltip && active && clampedTooltip && (
          <div className="hbx-piechart-tooltip" style={{ left: clampedTooltip[0], top: clampedTooltip[1] }}>
            <div className="hbx-piechart-tooltip-row">
              <span className="hbx-piechart-tooltip-name"><span className="hbx-piechart-swatch" style={{ background: colorAt(active.d, active.i) }}></span>{active.d.label}</span>
              <span className="hbx-piechart-tooltip-value">{valueFormatter(active.value)} ({Math.round(active.pct * 100)}%)</span>
            </div>
          </div>
        )}
      </div>
      {showLegend && (
        <div className="hbx-piechart-legend">
          {data.map((d, i) => (
            <span key={d.key || i} className="hbx-piechart-legend-item"><span className="hbx-piechart-legend-dot" style={{ background: colorAt(d, i) }}></span>{d.label} · {valueFormatter(Number(d.value) || 0)}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export { PieChart };
