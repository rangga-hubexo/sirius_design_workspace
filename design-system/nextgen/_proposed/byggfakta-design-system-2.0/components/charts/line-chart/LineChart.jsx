import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-linechart-css', `
.hbx-linechart{display:flex;flex-direction:column;gap:12px;width:100%}
.hbx-linechart-plot{position:relative;width:100%}
.hbx-linechart-tooltip{position:absolute;z-index:10;pointer-events:none;background:var(--popover);color:var(--popover-foreground);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow-popover);padding:8px 10px;font:var(--type-caption);min-width:130px;transform:translateX(-50%)}
.hbx-linechart-tooltip-label{font:var(--type-caption-medium);color:var(--foreground);margin-bottom:4px}
.hbx-linechart-tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hbx-linechart-tooltip-row+.hbx-linechart-tooltip-row{margin-top:3px}
.hbx-linechart-tooltip-name{display:flex;align-items:center;gap:6px;color:var(--muted-foreground)}
.hbx-linechart-tooltip-value{font-weight:var(--font-weight-medium);color:var(--foreground)}
.hbx-linechart-swatch{width:8px;height:8px;border-radius:2px;flex-shrink:0}
.hbx-linechart-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px}
.hbx-linechart-legend-item{display:flex;align-items:center;gap:6px;font:var(--type-caption);color:var(--foreground)}
.hbx-linechart-legend-dot{width:8px;height:8px;border-radius:9999px;flex-shrink:0}
`);

// Default series colors: steps of the green ramp only (tokens/charts.css), ordered for contrast between neighbours.
const DEFAULT_COLORS = ['var(--chart-green-2)', 'var(--chart-green-5)', 'var(--chart-green-1)', 'var(--chart-green-3)', 'var(--chart-green-6)'];
function colorAt(s, i) { return s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]; }

function linePath(points) {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
}
// Catmull-rom to cubic-bezier — smooth "natural" curve through points.
function smoothPath(points) {
  if (points.length < 3) return linePath(points);
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function LineChart({
  data,
  index,
  series,
  height = 280,
  curved = true,
  showDots = false,
  showGrid = true,
  showLegend = true,
  showXAxis = true,
  showYAxis = false,
  axisWidth = 40,
  strokeWidth = 2,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
  ...props
}) {
  const containerRef = React.useRef(null);
  const [width, setWidth] = React.useState(600);
  const [activeIndex, setActiveIndex] = React.useState(null);

  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width || 600);
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      if (w > 0) setWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = data ? data.length : 0;
  const margin = { top: 12, right: 12, bottom: showXAxis ? 24 : 8, left: showYAxis ? axisWidth : 8 };
  const plotW = Math.max(1, width - margin.left - margin.right);
  const plotH = Math.max(1, height - margin.top - margin.bottom);

  const maxVal = React.useMemo(() => {
    if (!n) return 1;
    return Math.max(1, ...data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0)));
  }, [data, series, n]);
  const minVal = React.useMemo(() => {
    if (!n) return 0;
    return Math.min(0, ...data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0)));
  }, [data, series, n]);
  const range = (maxVal - minVal) * 1.15 || 1;
  const niceMax = minVal + range;

  const xAt = (i) => (n <= 1 ? margin.left + plotW / 2 : margin.left + (i / (n - 1)) * plotW);
  const yAt = (v) => margin.top + plotH - ((v - minVal) / range) * plotH;

  const gridTicks = 4;
  const gridYs = Array.from({ length: gridTicks + 1 }, (_, i) => margin.top + (i / gridTicks) * plotH);

  function handleMove(e) {
    if (!n) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const rel = n <= 1 ? 0 : (mx - margin.left) / plotW;
    setActiveIndex(Math.min(n - 1, Math.max(0, Math.round(rel * (n - 1)))));
  }

  if (!n) {
    return <div className={cx('hbx-linechart', className)} style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)', font: 'var(--type-body-sm)', ...style }} {...props}>No data yet</div>;
  }

  const activeX = activeIndex != null ? xAt(activeIndex) : null;
  const tooltipLeft = activeX != null ? Math.min(width - margin.right - 65, Math.max(margin.left + 65, activeX)) : null;

  return (
    <div className={cx('hbx-linechart', className)} style={style} {...props}>
      <div ref={containerRef} className="hbx-linechart-plot" style={{ height }} onMouseMove={handleMove} onMouseLeave={() => setActiveIndex(null)}>
        <svg width={width} height={height} style={{ display: 'block' }}>
          {showGrid && gridYs.map((gy, i) => (
            <line key={i} x1={margin.left} x2={width - margin.right} y1={gy} y2={gy} stroke="var(--border)" strokeDasharray="4 4" />
          ))}
          {showYAxis && gridYs.map((gy, i) => (
            <text key={i} x={margin.left - 8} y={gy + 4} textAnchor="end" fill="var(--muted-foreground)" style={{ font: 'var(--type-caption)' }}>
              {valueFormatter(Math.round(niceMax - (i / gridTicks) * range))}
            </text>
          ))}
          {activeIndex != null && <line x1={activeX} x2={activeX} y1={margin.top} y2={margin.top + plotH} stroke="var(--border)" />}
          {series.map((s, i) => {
            const pts = data.map((d, di) => [xAt(di), yAt(Number(d[s.key]) || 0)]);
            const lineD = curved ? smoothPath(pts) : linePath(pts);
            return (
              <g key={s.key}>
                <path d={lineD} fill="none" stroke={colorAt(s, i)} strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" />
                {showDots && pts.map((p, di) => (
                  <circle key={di} cx={p[0]} cy={p[1]} r="3" fill={colorAt(s, i)} stroke="var(--background)" strokeWidth="1.5" />
                ))}
                {activeIndex != null && !showDots && (
                  <circle cx={pts[activeIndex][0]} cy={pts[activeIndex][1]} r="4" fill="var(--background)" stroke={colorAt(s, i)} strokeWidth="2" />
                )}
              </g>
            );
          })}
          {showXAxis && data.map((d, i) => {
            if (n > 8 && i % Math.ceil(n / 8) !== 0) return null;
            return <text key={i} x={xAt(i)} y={height - 6} textAnchor="middle" fill="var(--muted-foreground)" style={{ font: 'var(--type-caption)' }}>{d[index]}</text>;
          })}
        </svg>
        {activeIndex != null && (
          <div className="hbx-linechart-tooltip" style={{ left: tooltipLeft, top: margin.top }}>
            <div className="hbx-linechart-tooltip-label">{data[activeIndex][index]}</div>
            {series.map((s, i) => (
              <div key={s.key} className="hbx-linechart-tooltip-row">
                <span className="hbx-linechart-tooltip-name"><span className="hbx-linechart-swatch" style={{ background: colorAt(s, i) }}></span>{s.label}</span>
                <span className="hbx-linechart-tooltip-value">{valueFormatter(Number(data[activeIndex][s.key]) || 0)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {showLegend && series.length > 1 && (
        <div className="hbx-linechart-legend">
          {series.map((s, i) => (
            <span key={s.key} className="hbx-linechart-legend-item"><span className="hbx-linechart-legend-dot" style={{ background: colorAt(s, i) }}></span>{s.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export { LineChart };
