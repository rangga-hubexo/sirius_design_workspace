import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-radialchart-css', `
.hbx-radialchart{display:flex;flex-direction:column;align-items:center;gap:16px}
.hbx-radialchart-plot{position:relative}
.hbx-radialchart-arc{transition:opacity var(--duration-color) var(--ease-out)}
.hbx-radialchart-center{position:absolute;left:50%;display:flex;flex-direction:column;align-items:center;pointer-events:none;text-align:center}
.hbx-radialchart-center-value{font:var(--type-h1);color:var(--foreground)}
.hbx-radialchart-center-caption{font:var(--type-caption);color:var(--muted-foreground)}
.hbx-radialchart-tooltip{position:absolute;z-index:10;pointer-events:none;background:var(--popover);color:var(--popover-foreground);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow-popover);padding:8px 10px;font:var(--type-caption);min-width:120px;transform:translate(-50%,-50%)}
.hbx-radialchart-tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hbx-radialchart-tooltip-name{display:flex;align-items:center;gap:6px;color:var(--muted-foreground)}
.hbx-radialchart-tooltip-value{font-weight:var(--font-weight-medium);color:var(--foreground)}
.hbx-radialchart-swatch{width:8px;height:8px;border-radius:2px;flex-shrink:0}
.hbx-radialchart-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px}
.hbx-radialchart-legend-item{display:flex;align-items:center;gap:6px;font:var(--type-caption);color:var(--foreground)}
.hbx-radialchart-legend-dot{width:8px;height:8px;border-radius:9999px;flex-shrink:0}
`);

// Default series colors: steps of the green ramp only (tokens/charts.css), ordered for contrast between neighbours.
const DEFAULT_COLORS = ['var(--chart-green-2)', 'var(--chart-green-5)', 'var(--chart-green-1)', 'var(--chart-green-3)', 'var(--chart-green-6)'];
function colorAt(d, i) { return d.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]; }
function polar(px, py, r, angle) { return [px + r * Math.sin(angle), py - r * Math.cos(angle)]; }
const TAU = Math.PI * 2;

function arcPath(px, py, r, a0, a1) {
  const sweep = a1 - a0;
  const large = Math.abs(sweep) > Math.PI ? 1 : 0;
  const dir = sweep >= 0 ? 1 : 0;
  const [x0, y0] = polar(px, py, r, a0);
  const [x1, y1] = polar(px, py, r, a1);
  return `M${x0},${y0} A${r},${r} 0 ${large} ${dir} ${x1},${y1}`;
}

function RadialChart({
  data,
  variant = 'concentric',
  maxValue,
  size = 260,
  startAngle = 0,
  endAngle = 360,
  barWidth = 18,
  barGap = 6,
  rounded = true,
  showTrack = true,
  showLabel,
  labelCaption = 'Total',
  showLegend = true,
  showTooltip = true,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
  ...props
}) {
  const [activeIndex, setActiveIndex] = React.useState(null);
  const total = data ? data.reduce((sum, d) => sum + (Number(d.value) || 0), 0) : 0;

  if (!data || !data.length) {
    return <div className={cx('hbx-radialchart', className)} style={{ height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)', font: 'var(--type-body-sm)', ...style }} {...props}>No data yet</div>;
  }

  const isGauge = Math.abs(endAngle - startAngle) < 359;
  const centerX = size / 2;
  const centerY = isGauge ? size * 0.62 : size / 2;
  const a0 = (startAngle * Math.PI) / 180;
  const a1 = (endAngle * Math.PI) / 180;
  const span = a1 - a0;
  const stacked = variant === 'stacked';
  const domainMax = maxValue != null ? maxValue : stacked ? total : Math.max(1, ...data.map((d) => Number(d.value) || 0));
  const outerR = size / 2 - 4;

  const arcs = stacked
    ? (() => {
        const r = outerR - barWidth / 2;
        let acc = 0;
        return data.map((d, i) => {
          const v = Number(d.value) || 0;
          const s = a0 + (acc / domainMax) * span;
          acc += v;
          const e = a0 + (acc / domainMax) * span;
          return { d, i, r, start: s, end: e, value: v };
        });
      })()
    : data.map((d, i) => {
        const r = outerR - barWidth / 2 - i * (barWidth + barGap);
        const v = Number(d.value) || 0;
        const frac = Math.max(0, Math.min(1, v / domainMax));
        return { d, i, r, start: a0, end: a0 + frac * span, value: v, full: frac >= 0.999 && Math.abs(span) >= TAU - 0.001 };
      });

  const active = activeIndex != null ? arcs[activeIndex] : null;
  const tooltipRaw = active ? polar(centerX, centerY, active.r, (active.start + active.end) / 2) : null;
  const tooltipPos = tooltipRaw ? [Math.min(size - 60, Math.max(60, tooltipRaw[0])), Math.min(size - 20, Math.max(20, tooltipRaw[1]))] : null;
  const centerValue = typeof showLabel === 'string' || typeof showLabel === 'number' ? showLabel : valueFormatter(stacked ? total : Number(data[0].value) || 0);
  const centerCaption = stacked ? labelCaption : data.length === 1 ? data[0].label : labelCaption;

  return (
    <div className={cx('hbx-radialchart', className)} style={style} {...props}>
      <div className="hbx-radialchart-plot" style={{ width: size, height: isGauge ? size * 0.7 : size }}>
        <svg width={size} height={isGauge ? size * 0.7 : size} onMouseLeave={() => setActiveIndex(null)} style={{ display: 'block' }}>
          {showTrack && (stacked ? [outerR - barWidth / 2] : arcs.map((a) => a.r)).map((r, i) => (
            Math.abs(span) >= TAU - 0.001
              ? <circle key={i} cx={centerX} cy={centerY} r={r} fill="none" stroke="var(--muted)" strokeWidth={barWidth} />
              : <path key={i} d={arcPath(centerX, centerY, r, a0, a1)} fill="none" stroke="var(--muted)" strokeWidth={barWidth} strokeLinecap={rounded ? 'round' : 'butt'} />
          ))}
          {arcs.map(({ d, i, r, start, end, full }) => {
            const isActive = activeIndex === i;
            const opacity = activeIndex == null || isActive ? 1 : 0.5;
            const common = { className: 'hbx-radialchart-arc', stroke: colorAt(d, i), strokeWidth: barWidth, fill: 'none', opacity, onMouseEnter: () => showTooltip && setActiveIndex(i) };
            if (full) return <circle key={d.key || i} cx={centerX} cy={centerY} r={r} {...common} />;
            if (Math.abs(end - start) < 0.0001) return null;
            return <path key={d.key || i} d={arcPath(centerX, centerY, r, start, end)} strokeLinecap={rounded ? 'round' : 'butt'} {...common} />;
          })}
        </svg>
        {showLabel !== false && (
          <div className="hbx-radialchart-center" style={{ top: centerY, transform: 'translate(-50%,-50%)' }}>
            <span className="hbx-radialchart-center-value">{active ? valueFormatter(active.value) : centerValue}</span>
            <span className="hbx-radialchart-center-caption">{active ? active.d.label : centerCaption}</span>
          </div>
        )}
        {showTooltip && active && tooltipPos && (
          <div className="hbx-radialchart-tooltip" style={{ left: tooltipPos[0], top: tooltipPos[1] }}>
            <div className="hbx-radialchart-tooltip-row">
              <span className="hbx-radialchart-tooltip-name"><span className="hbx-radialchart-swatch" style={{ background: colorAt(active.d, active.i) }}></span>{active.d.label}</span>
              <span className="hbx-radialchart-tooltip-value">{valueFormatter(active.value)}</span>
            </div>
          </div>
        )}
      </div>
      {showLegend && (
        <div className="hbx-radialchart-legend">
          {data.map((d, i) => (
            <span key={d.key || i} className="hbx-radialchart-legend-item"><span className="hbx-radialchart-legend-dot" style={{ background: colorAt(d, i) }}></span>{d.label} · {valueFormatter(Number(d.value) || 0)}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export { RadialChart };
