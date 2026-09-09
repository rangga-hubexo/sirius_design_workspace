import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';

injectCSS('hbx-segbar-css', `
.hbx-segbar{display:flex;flex-direction:column;gap:14px}
.hbx-segbar-wrap{position:relative;width:100%}
.hbx-segbar-track{display:flex;width:100%;gap:3px;height:12px}
.hbx-segbar-seg{min-width:0;border-radius:var(--radius-full);cursor:default;transition:opacity var(--duration-slide) var(--ease-out),filter var(--duration-slide) var(--ease-out)}
@media (hover:hover) and (pointer:fine){
.hbx-segbar-track:hover .hbx-segbar-seg{opacity:.4}
.hbx-segbar-track .hbx-segbar-seg:hover{opacity:1;filter:brightness(1.08)}
.hbx-segbar-track:hover .hbx-segbar-stripe{animation-play-state:paused}
}
.hbx-segbar-seg--animated{position:relative;overflow:hidden}
.hbx-segbar-stripe{position:absolute;top:0;bottom:0;left:0;width:calc(100% + 17px);animation:hbx-segbar-stripe 1.6s linear infinite}
@keyframes hbx-segbar-stripe{from{transform:translateX(-17px)}to{transform:translateX(0)}}
@media (prefers-reduced-motion:reduce){.hbx-segbar-stripe{animation:none;transform:translateX(-17px)}}
.hbx-segbar-badge{position:absolute;top:50%;transform:translate(-50%,-50%);background:var(--primary);color:var(--primary-foreground);font-size:14px;font-weight:var(--font-weight-regular,400);line-height:1;padding:5px 10px;border-radius:var(--radius-full);border:2px solid var(--background);white-space:nowrap;pointer-events:none}
.hbx-segbar-legend{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0;padding:0;list-style:none}
.hbx-segbar-lg{display:inline-flex;align-items:center;gap:7px;font-size:14px;color:var(--foreground)}
.hbx-segbar-dot{width:9px;height:9px;border-radius:3px;flex:none}
`);

const PALETTE = ['var(--chart-green-1)', 'var(--chart-green-2)', 'var(--chart-green-3)', 'var(--chart-green-5)'];
function paletteAt(i) { return PALETTE[i % PALETTE.length]; }
function stripeFill(base) {
  const tint = `color-mix(in srgb, ${base} 45%, #fff)`;
  return `repeating-linear-gradient(45deg, ${base}, ${base} 6px, ${tint} 6px, ${tint} 12px)`;
}
function fillFor(seg, i) {
  const base = seg.color || paletteAt(i);
  return seg.animated ? stripeFill(base) : base;
}

function SegmentedBar({ segments, formatValue = (v) => v, hideLegend = false, hideValues = false, className, style, ...props }) {
  const total = segments.reduce((s, x) => s + Math.max(0, x.value || 0), 0);
  let acc = 0;
  const placed = segments.map((seg, i) => {
    const share = total > 0 ? Math.max(0, seg.value || 0) / total : 1 / segments.length;
    const center = (acc + share / 2) * 100;
    acc += share;
    return { seg, i, share, center };
  });
  return (
    <div className={cx('hbx-segbar', className)} style={style} {...props}>
      <div className="hbx-segbar-wrap">
        <div className="hbx-segbar-track">
          {placed.map(({ seg, i, share }) => (
            <span
              key={seg.id}
              className={cx('hbx-segbar-seg', seg.animated && 'hbx-segbar-seg--animated')}
              aria-label={`${seg.label}: ${seg.value}`}
              title={seg.label}
              style={{ flexGrow: share, flexBasis: 0, background: seg.animated ? (seg.color || paletteAt(i)) : fillFor(seg, i) }}
            >{seg.animated && <span className="hbx-segbar-stripe" style={{ backgroundImage: stripeFill(seg.color || paletteAt(i)) }}></span>}</span>
          ))}
        </div>
        {!hideValues && placed.map(({ seg, center }) => (
          <span key={seg.id} className="hbx-segbar-badge" style={{ left: center + '%' }}>{formatValue(seg.value, seg)}</span>
        ))}
      </div>
      {!hideLegend && (
        <ul className="hbx-segbar-legend" aria-hidden="true">
          {segments.map((seg, i) => (
            <li key={seg.id} className="hbx-segbar-lg">
              <span className="hbx-segbar-dot" style={{ background: fillFor(seg, i) }}></span>
              <span>{seg.label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { SegmentedBar };
