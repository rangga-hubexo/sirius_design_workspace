import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-radarchart-css', `
.hbx-radarchart{display:flex;flex-direction:column;align-items:center;gap:16px}
.hbx-radarchart-plot{position:relative}
.hbx-radarchart-tooltip{position:absolute;z-index:10;pointer-events:none;background:var(--popover);color:var(--popover-foreground);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow-popover);padding:8px 10px;font:var(--type-caption);min-width:130px;transform:translate(-50%,-50%)}
.hbx-radarchart-tooltip-label{font:var(--type-caption-medium);color:var(--foreground);margin-bottom:4px}
.hbx-radarchart-tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hbx-radarchart-tooltip-row+.hbx-radarchart-tooltip-row{margin-top:3px}
.hbx-radarchart-tooltip-name{display:flex;align-items:center;gap:6px;color:var(--muted-foreground)}
.hbx-radarchart-tooltip-value{font-weight:var(--font-weight-medium);color:var(--foreground)}
.hbx-radarchart-swatch{width:8px;height:8px;border-radius:2px;flex-shrink:0}
.hbx-radarchart-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px}
.hbx-radarchart-legend-item{display:flex;align-items:center;gap:6px;font:var(--type-caption);color:var(--foreground)}
.hbx-radarchart-legend-dot{width:8px;height:8px;border-radius:9999px;flex-shrink:0}
`);

// Default series colors: steps of the green ramp only (tokens/charts.css), ordered for contrast between neighbours.
const DEFAULT_COLORS = ['var(--chart-green-2)', 'var(--chart-green-5)', 'var(--chart-green-1)', 'var(--chart-green-3)', 'var(--chart-green-6)'];
function colorAt(s, i) { return s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]; }
function polar(px, py, r, angle) { return [px + r * Math.sin(angle), py - r * Math.cos(angle)]; }
function polygon(points) { return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ') + ' Z'; }

function RadarChart({
  data,
  index,
  series,
  size = 300,
  levels = 4,
  fillOpacity = 0.2,
  showGrid = true,
  showDots = true,
  showLegend = true,
  showTooltip = true,
  strokeWidth = 2,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
  ...props
}) {
  const [activeAxis, setActiveAxis] = React.useState(null);
  const n = data ? data.length : 0;

  const maxVal = React.useMemo(() => {
    if (!n) return 1;
    return Math.max(1, ...data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0)));
  }, [data, series, n]);
  const niceMax = maxVal * 1.1;

  if (!n) {
    return <div className={cx('hbx-radarchart', className)} style={{ height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)', font: 'var(--type-body-sm)', ...style }} {...props}>No data yet</div>;
  }

  const centerX = size / 2, centerY = size / 2;
  const R = size / 2 - 42;
  const angleAt = (i) => (i / n) * Math.PI * 2;
  const pointAt = (i, v) => polar(centerX, centerY, (Math.max(0, Number(v) || 0) / niceMax) * R, angleAt(i));

  const gridRings = Array.from({ length: levels }, (_, l) => {
    const r = ((l + 1) / levels) * R;
    return polygon(data.map((_, i) => polar(centerX, centerY, r, angleAt(i))));
  });

  function handleMove(e) {
    if (!showTooltip) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - rect.left - centerX;
    const dy = e.clientY - rect.top - centerY;
    if (Math.hypot(dx, dy) < 12) { setActiveAxis(null); return; }
    let a = Math.atan2(dx, -dy);
    if (a < 0) a += Math.PI * 2;
    setActiveAxis(Math.round(a / ((Math.PI * 2) / n)) % n);
  }

  const activeVertex = activeAxis != null ? polar(centerX, centerY, R * 0.72, angleAt(activeAxis)) : null;
  const tooltipPos = activeVertex ? [Math.min(size - 60, Math.max(60, activeVertex[0])), Math.min(size - 24, Math.max(24, activeVertex[1]))] : null;

  return (
    <div className={cx('hbx-radarchart', className)} style={style} {...props}>
      <div className="hbx-radarchart-plot" style={{ width: size, height: size }}>
        <svg width={size} height={size} onMouseMove={handleMove} onMouseLeave={() => setActiveAxis(null)} style={{ display: 'block' }}>
          {showGrid && gridRings.map((d, l) => (
            <path key={l} d={d} fill="none" stroke="var(--border)" />
          ))}
          {showGrid && data.map((_, i) => {
            const [x, y] = polar(centerX, centerY, R, angleAt(i));
            return <line key={i} x1={centerX} y1={centerY} x2={x} y2={y} stroke="var(--border)" />;
          })}
          {activeAxis != null && (() => {
            const [x, y] = polar(centerX, centerY, R, angleAt(activeAxis));
            return <line x1={centerX} y1={centerY} x2={x} y2={y} stroke="var(--muted-foreground)" strokeDasharray="4 4" />;
          })()}
          {series.map((s, si) => {
            const pts = data.map((d, i) => pointAt(i, d[s.key]));
            return (
              <g key={s.key}>
                <path d={polygon(pts)} fill={colorAt(s, si)} fillOpacity={fillOpacity} stroke={colorAt(s, si)} strokeWidth={strokeWidth} strokeLinejoin="round" />
                {showDots && pts.map((p, i) => (
                  <circle key={i} cx={p[0]} cy={p[1]} r={activeAxis === i ? 4 : 3} fill={colorAt(s, si)} stroke="var(--background)" strokeWidth="1.5" />
                ))}
              </g>
            );
          })}
          {data.map((d, i) => {
            const [x, y] = polar(centerX, centerY, R + 18, angleAt(i));
            const anchor = Math.abs(x - centerX) < 6 ? 'middle' : x > centerX ? 'start' : 'end';
            return (
              <text key={i} x={x} y={y + 4} textAnchor={anchor} fill={activeAxis === i ? 'var(--foreground)' : 'var(--muted-foreground)'} style={{ font: 'var(--type-caption)' }}>{d[index]}</text>
            );
          })}
        </svg>
        {showTooltip && activeAxis != null && tooltipPos && (
          <div className="hbx-radarchart-tooltip" style={{ left: tooltipPos[0], top: tooltipPos[1] }}>
            <div className="hbx-radarchart-tooltip-label">{data[activeAxis][index]}</div>
            {series.map((s, si) => (
              <div key={s.key} className="hbx-radarchart-tooltip-row">
                <span className="hbx-radarchart-tooltip-name"><span className="hbx-radarchart-swatch" style={{ background: colorAt(s, si) }}></span>{s.label}</span>
                <span className="hbx-radarchart-tooltip-value">{valueFormatter(Number(data[activeAxis][s.key]) || 0)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {showLegend && (
        <div className="hbx-radarchart-legend">
          {series.map((s, si) => (
            <span key={s.key} className="hbx-radarchart-legend-item"><span className="hbx-radarchart-legend-dot" style={{ background: colorAt(s, si) }}></span>{s.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export { RadarChart };
