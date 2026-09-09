import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-barchart-css', `
.hbx-barchart{display:flex;flex-direction:column;gap:12px;width:100%}
.hbx-barchart-plot{position:relative;width:100%}
.hbx-barchart-bar{transition:opacity 120ms var(--ease-out)}
.hbx-barchart-tooltip{position:absolute;z-index:10;pointer-events:none;background:var(--popover);color:var(--popover-foreground);border:1px solid var(--border);border-radius:var(--radius-md);box-shadow:var(--shadow-popover);padding:8px 10px;font:var(--type-caption);min-width:130px;transform:translateX(-50%)}
.hbx-barchart-tooltip-label{font:var(--type-caption-medium);color:var(--foreground);margin-bottom:4px}
.hbx-barchart-tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hbx-barchart-tooltip-row+.hbx-barchart-tooltip-row{margin-top:3px}
.hbx-barchart-tooltip-name{display:flex;align-items:center;gap:6px;color:var(--muted-foreground)}
.hbx-barchart-tooltip-value{font-weight:var(--font-weight-medium);color:var(--foreground)}
.hbx-barchart-swatch{width:8px;height:8px;border-radius:2px;flex-shrink:0}
.hbx-barchart-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px}
.hbx-barchart-legend-item{display:flex;align-items:center;gap:6px;font:var(--type-caption);color:var(--foreground)}
.hbx-barchart-legend-dot{width:8px;height:8px;border-radius:9999px;flex-shrink:0}
`);

// Default series colors: steps of the green ramp only (tokens/charts.css), ordered for contrast between neighbours.
const DEFAULT_COLORS = ['var(--chart-green-2)', 'var(--chart-green-5)', 'var(--chart-green-1)', 'var(--chart-green-3)', 'var(--chart-green-6)'];
function colorAt(s, i) { return s.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length]; }

// Rect with only the top two corners rounded (vertical bars rest flush on the baseline).
function roundedTopRect(x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h));
  if (h <= 0 || w <= 0) return '';
  if (rr <= 0) return `M${x},${y} h${w} v${h} h${-w} Z`;
  return `M${x},${y + rr} A${rr},${rr} 0 0 1 ${x + rr},${y} H${x + w - rr} A${rr},${rr} 0 0 1 ${x + w},${y + rr} V${y + h} H${x} Z`;
}
// Rect with only the right two corners rounded (horizontal bars start flush at the axis).
function roundedRightRect(x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, h / 2, w));
  if (h <= 0 || w <= 0) return '';
  if (rr <= 0) return `M${x},${y} h${w} v${h} h${-w} Z`;
  return `M${x},${y} H${x + w - rr} A${rr},${rr} 0 0 1 ${x + w},${y + rr} V${y + h - rr} A${rr},${rr} 0 0 1 ${x + w - rr},${y + h} H${x} Z`;
}

function BarChart({
  data,
  index,
  series,
  layout = 'vertical',
  height = 280,
  stacked = false,
  barRadius = 4,
  labelWidth = 120,
  axisWidth = 40,
  showGrid = true,
  showLegend = true,
  showXAxis = true,
  showYAxis = false,
  valueFormatter = (v) => v.toLocaleString(),
  className,
  style,
  ...props
}) {
  const containerRef = React.useRef(null);
  const [width, setWidth] = React.useState(600);
  const [activeIndex, setActiveIndex] = React.useState(null);
  const horizontal = layout === 'horizontal';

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
  const margin = horizontal
    ? { top: 8, right: 16, bottom: showXAxis ? 24 : 8, left: labelWidth }
    : { top: 12, right: 12, bottom: showXAxis ? 24 : 8, left: showYAxis ? axisWidth : 8 };
  const plotW = Math.max(1, width - margin.left - margin.right);
  const plotH = Math.max(1, height - margin.top - margin.bottom);
  const baselineY = margin.top + plotH;

  const maxVal = React.useMemo(() => {
    if (!n) return 1;
    if (stacked) return Math.max(1, ...data.map((d) => series.reduce((sum, s) => sum + (Number(d[s.key]) || 0), 0)));
    return Math.max(1, ...data.flatMap((d) => series.map((s) => Number(d[s.key]) || 0)));
  }, [data, series, stacked, n]);
  const niceMax = maxVal * 1.15;

  const gridTicks = 4;
  const gridYs = Array.from({ length: gridTicks + 1 }, (_, i) => margin.top + (i / gridTicks) * plotH);
  const gridXs = Array.from({ length: gridTicks + 1 }, (_, i) => margin.left + (i / gridTicks) * plotW);

  const band = (horizontal ? plotH : plotW) / Math.max(1, n);
  const groupGap = Math.min(24, band * 0.24);
  const groupSize = band - groupGap;
  const barGap = 3;
  const barSize = stacked ? groupSize : Math.max(2, (groupSize - barGap * (series.length - 1)) / series.length);

  function handleMove(e) {
    if (!n) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const m = horizontal ? e.clientY - rect.top - margin.top : e.clientX - rect.left - margin.left;
    setActiveIndex(Math.min(n - 1, Math.max(0, Math.floor(m / band))));
  }

  if (!n) {
    return <div className={cx('hbx-barchart', className)} style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)', font: 'var(--type-body-sm)', ...style }} {...props}>No data yet</div>;
  }

  const activeCenter = activeIndex != null ? (horizontal ? margin.top : margin.left) + activeIndex * band + band / 2 : null;
  const tooltipLeft = activeIndex != null
    ? horizontal
      ? Math.min(width - margin.right - 65, Math.max(margin.left + 65, margin.left + plotW * 0.5))
      : Math.min(width - margin.right - 65, Math.max(margin.left + 65, activeCenter))
    : null;
  const tooltipTop = activeIndex != null ? (horizontal ? Math.max(8, activeCenter - 44) : margin.top) : null;

  return (
    <div className={cx('hbx-barchart', className)} style={style} {...props}>
      <div ref={containerRef} className="hbx-barchart-plot" style={{ height }} onMouseMove={handleMove} onMouseLeave={() => setActiveIndex(null)}>
        <svg width={width} height={height} style={{ display: 'block' }}>
          {showGrid && (horizontal
            ? gridXs.map((gx, i) => <line key={i} x1={gx} x2={gx} y1={margin.top} y2={baselineY} stroke="var(--border)" strokeDasharray="4 4" />)
            : gridYs.map((gy, i) => <line key={i} x1={margin.left} x2={width - margin.right} y1={gy} y2={gy} stroke="var(--border)" strokeDasharray="4 4" />))}
          {!horizontal && showYAxis && gridYs.slice(0, -1).map((gy, i) => (
            <text key={i} x={margin.left - 8} y={gy + 4} textAnchor="end" fill="var(--muted-foreground)" style={{ font: 'var(--type-caption)' }}>
              {valueFormatter(Math.round(niceMax - (i / gridTicks) * niceMax))}
            </text>
          ))}
          {activeIndex != null && (horizontal
            ? <rect x={margin.left} y={margin.top + activeIndex * band} width={plotW} height={band} fill="var(--muted)" opacity="0.5" />
            : <rect x={margin.left + activeIndex * band} y={margin.top} width={band} height={plotH} fill="var(--muted)" opacity="0.5" />)}
          {data.map((d, di) => {
            const groupStart = (horizontal ? margin.top : margin.left) + di * band + groupGap / 2;
            if (stacked) {
              let acc = 0;
              return series.map((s, i) => {
                const v = Number(d[s.key]) || 0;
                const isLast = i === series.length - 1;
                if (horizontal) {
                  const w = (v / niceMax) * plotW;
                  const x = margin.left + (acc / niceMax) * plotW;
                  acc += v;
                  return <path key={s.key} className="hbx-barchart-bar" d={roundedRightRect(x, groupStart, w, barSize, isLast ? barRadius : 0)} fill={colorAt(s, i)} opacity={activeIndex === di || activeIndex == null ? 1 : 0.45} />;
                }
                const h = (v / niceMax) * plotH;
                const y = baselineY - (acc / niceMax) * plotH - h;
                acc += v;
                return <path key={s.key} className="hbx-barchart-bar" d={roundedTopRect(groupStart, y, barSize, h, isLast ? barRadius : 0)} fill={colorAt(s, i)} opacity={activeIndex === di || activeIndex == null ? 1 : 0.45} />;
              });
            }
            return series.map((s, i) => {
              const v = Number(d[s.key]) || 0;
              const offset = groupStart + i * (barSize + barGap);
              const opacity = activeIndex === di || activeIndex == null ? 1 : 0.45;
              if (horizontal) {
                const w = (v / niceMax) * plotW;
                return <path key={s.key} className="hbx-barchart-bar" d={roundedRightRect(margin.left, offset, w, barSize, barRadius)} fill={colorAt(s, i)} opacity={opacity} />;
              }
              const h = (v / niceMax) * plotH;
              return <path key={s.key} className="hbx-barchart-bar" d={roundedTopRect(offset, baselineY - h, barSize, h, barRadius)} fill={colorAt(s, i)} opacity={opacity} />;
            });
          })}
          {horizontal && data.map((d, i) => (
            <text key={i} x={margin.left - 8} y={margin.top + i * band + band / 2 + 4} textAnchor="end" fill={activeIndex === i ? 'var(--foreground)' : 'var(--muted-foreground)'} style={{ font: 'var(--type-caption)' }}>{d[index]}</text>
          ))}
          {horizontal && showXAxis && gridXs.map((gx, i) => (
            <text key={i} x={gx} y={height - 6} textAnchor={i === 0 ? 'start' : i === gridTicks ? 'end' : 'middle'} fill="var(--muted-foreground)" style={{ font: 'var(--type-caption)' }}>
              {valueFormatter(Math.round((i / gridTicks) * niceMax))}
            </text>
          ))}
          {!horizontal && showXAxis && data.map((d, i) => {
            if (n > 10 && i % Math.ceil(n / 10) !== 0) return null;
            return <text key={i} x={margin.left + i * band + band / 2} y={height - 6} textAnchor="middle" fill="var(--muted-foreground)" style={{ font: 'var(--type-caption)' }}>{d[index]}</text>;
          })}
        </svg>
        {activeIndex != null && (
          <div className="hbx-barchart-tooltip" style={{ left: tooltipLeft, top: tooltipTop }}>
            <div className="hbx-barchart-tooltip-label">{data[activeIndex][index]}</div>
            {series.map((s, i) => (
              <div key={s.key} className="hbx-barchart-tooltip-row">
                <span className="hbx-barchart-tooltip-name"><span className="hbx-barchart-swatch" style={{ background: colorAt(s, i) }}></span>{s.label}</span>
                <span className="hbx-barchart-tooltip-value">{valueFormatter(Number(data[activeIndex][s.key]) || 0)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {showLegend && series.length > 1 && (
        <div className="hbx-barchart-legend">
          {series.map((s, i) => (
            <span key={s.key} className="hbx-barchart-legend-item"><span className="hbx-barchart-legend-dot" style={{ background: colorAt(s, i) }}></span>{s.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export { BarChart };
