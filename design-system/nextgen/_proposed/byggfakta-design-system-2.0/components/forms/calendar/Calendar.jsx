import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Input } from '../input/Input.jsx';

injectCSS('hbx-calendar-css', `
.hbx-cal-wrap{position:relative;display:inline-flex;flex-direction:column;gap:4px;width:100%;box-sizing:border-box}
.hbx-cal-input-wrap{position:relative}
.hbx-cal-icon{position:absolute;top:50%;left:10px;transform:translateY(-50%);width:16px;height:16px;color:var(--muted-foreground);pointer-events:none;display:flex}
.hbx-cal-icon svg{width:16px;height:16px}
.hbx-cal-input{padding-left:36px}
.hbx-cal-error{font-size:12px;line-height:16px;color:var(--destructive)}
.hbx-cal-popover{position:absolute;z-index:50;top:calc(100% + 4px);left:0;background:var(--background);border:1px solid var(--border);border-radius:10px;box-shadow:var(--shadow-popover);padding:12px;box-sizing:border-box}
.hbx-cal-months{display:flex;gap:20px}
.hbx-cal-nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:4px}
.hbx-cal-nav-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;border:0;background:transparent;color:var(--foreground);cursor:pointer;flex:none}
.hbx-cal-nav-btn:hover{background:var(--accent)}
.hbx-cal-nav-btn svg{width:16px;height:16px}
.hbx-cal-nav-spacer{width:28px;height:28px;flex:none}
.hbx-cal-label{font:var(--type-body-sm-medium);color:var(--foreground);text-transform:capitalize;text-align:center;flex:1}
.hbx-cal-dropdowns{display:flex;align-items:center;justify-content:center;gap:6px;flex:1}
.hbx-cal-dropdowns select{font:var(--type-body-sm-medium);color:var(--foreground);background:var(--background);border:1px solid var(--border);border-radius:8px;height:28px;padding:0 6px;cursor:pointer}
.hbx-cal-dropdowns select:focus-visible{outline:2px solid var(--ring);outline-offset:1px}
.hbx-cal-grid{display:grid;grid-template-columns:repeat(7,32px);gap:2px}
.hbx-cal-grid[data-weeknum=true]{grid-template-columns:28px repeat(7,32px)}
.hbx-cal-weekday{display:flex;align-items:center;justify-content:center;height:24px;font-size:11px;color:var(--muted-foreground)}
.hbx-cal-weeknum{display:flex;align-items:center;justify-content:center;width:28px;height:32px;font-size:11px;color:var(--muted-foreground)}
.hbx-cal-day{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;border:0;background:transparent;font-size:13px;color:var(--foreground);cursor:pointer;box-sizing:border-box}
.hbx-cal-day:hover{background:var(--accent)}
.hbx-cal-day[data-outside=true]{color:var(--muted-foreground);opacity:.5}
.hbx-cal-day[data-hidden=true]{visibility:hidden;pointer-events:none}
.hbx-cal-day[data-disabled=true]{color:var(--muted-foreground);opacity:.5;cursor:default;pointer-events:none}
.hbx-cal-day[data-today=true]{background:var(--accent);color:var(--accent-foreground)}
.hbx-cal-day[data-selected=true]{background:var(--primary);color:var(--primary-foreground)}
.hbx-cal-day[data-in-range=true]{background:var(--accent);border-radius:0}
.hbx-cal-day[data-range-start=true]{border-radius:8px 0 0 8px;background:var(--primary);color:var(--primary-foreground)}
.hbx-cal-day[data-range-end=true]{border-radius:0 8px 8px 0;background:var(--primary);color:var(--primary-foreground)}
`);

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => (d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : '');
const isSameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);

/* DD/MM/YYYY (also accepts . or - separators and 1-digit day/month); rejects impossible dates. */
function parseDate(s) {
  const m = String(s).trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  if (!m) return null;
  const d = new Date(+m[3], +m[2] - 1, +m[1]);
  return d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1] ? d : null;
}
/* ISO 8601 week number. */
function isoWeek(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - dayNum + 3);
  const firstThursday = date.getTime();
  date.setUTCMonth(0, 1);
  if (date.getUTCDay() !== 4) date.setUTCMonth(0, 1 + ((4 - date.getUTCDay()) + 7) % 7);
  return 1 + Math.round((firstThursday - date.getTime()) / 604800000);
}

function buildGrid(monthDate) {
  const year = monthDate.getFullYear(), month = monthDate.getMonth();
  const first = new Date(year, month, 1);
  const firstWeekday = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = firstWeekday; i > 0; i--) cells.push({ date: new Date(year, month, 1 - i), outside: true });
  for (let d = 1; d <= daysInMonth; d++) cells.push({ date: new Date(year, month, d), outside: false });
  let next = 1;
  while (cells.length % 7 !== 0) { cells.push({ date: new Date(year, month + 1, next), outside: true }); next++; }
  return cells;
}

function CalendarGlyph() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
}
function ChevronLeft() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>; }
function ChevronRight() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>; }

function Calendar({ mode = 'single', selected, onSelect, defaultOpen, captionLayout = 'label', numberOfMonths = 1, showWeekNumber = false, showOutsideDays = true, disabled, fromYear, toYear, error, formatErrorMessage = 'Invalid date format', onInputChange, className, style, ...props }) {
  const initial = mode === 'single' ? selected : mode === 'range' ? selected && selected.from : Array.isArray(selected) ? selected[0] : undefined;
  const [month, setMonth] = React.useState(() => startOfDay(initial || new Date()));
  const [open, setOpen] = React.useState(!!defaultOpen);
  const [rangeStart, setRangeStart] = React.useState(null);
  const [hasFormatError, setHasFormatError] = React.useState(false);
  const wrapRef = React.useRef(null);
  const today = startOfDay(new Date());

  const displayValue = mode === 'single' ? fmt(selected)
    : mode === 'range' ? (selected && selected.from ? `${fmt(selected.from)} - ${fmt(selected.to)}` : '')
    : (Array.isArray(selected) && selected.length ? selected.map(fmt).join(', ') : '');

  const [inputValue, setInputValue] = React.useState(displayValue);
  React.useEffect(() => { setInputValue(displayValue); setHasFormatError(false); }, [displayValue]);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) { setOpen(false); setRangeStart(null); } };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const isDayDisabled = (d) => {
    if (!disabled) return false;
    if (typeof disabled === 'function') return !!disabled(d);
    if (Array.isArray(disabled)) return disabled.some((s) => isSameDay(s, d));
    if (disabled.before && d < startOfDay(disabled.before)) return true;
    if (disabled.after && d > startOfDay(disabled.after)) return true;
    return false;
  };

  const isSelectedDay = (d) => {
    if (mode === 'single') return isSameDay(d, selected);
    if (mode === 'range') return isSameDay(d, selected && selected.from) || isSameDay(d, selected && selected.to);
    return Array.isArray(selected) && selected.some((s) => isSameDay(s, d));
  };
  const isInRange = (d) => mode === 'range' && selected && selected.from && selected.to && d > selected.from && d < selected.to;
  const isRangeStart = (d) => mode === 'range' && selected && selected.from && isSameDay(d, selected.from);
  const isRangeEnd = (d) => mode === 'range' && selected && selected.to && isSameDay(d, selected.to);

  const handleDayClick = (d) => {
    if (isDayDisabled(d)) return;
    if (mode === 'single') { onSelect && onSelect(d); setOpen(false); return; }
    if (mode === 'multiple') {
      const arr = Array.isArray(selected) ? selected : [];
      const exists = arr.some((s) => isSameDay(s, d));
      onSelect && onSelect(exists ? arr.filter((s) => !isSameDay(s, d)) : [...arr, d]);
      return;
    }
    if (!rangeStart) { setRangeStart(d); onSelect && onSelect({ from: d, to: undefined }); return; }
    const from = rangeStart <= d ? rangeStart : d;
    const to = rangeStart <= d ? d : rangeStart;
    onSelect && onSelect({ from, to });
    setRangeStart(null);
    setOpen(false);
  };

  /* Typed-input parsing, ported from the source wrapper: blur/Enter commits, an
     unparseable value shows the format error instead of silently reverting. */
  const parseAndApply = () => {
    const v = inputValue.trim();
    if (!v) return true;
    if (mode === 'range') {
      const parts = v.split('-').map((p) => p.trim());
      const from = parts.length === 2 ? parseDate(parts[0]) : null;
      const to = parts.length === 2 ? parseDate(parts[1]) : null;
      if (from && to && from <= to) { setHasFormatError(false); setMonth(startOfDay(from)); onSelect && onSelect({ from, to }); return true; }
    } else if (mode === 'multiple') {
      const dates = v.split(',').map((p) => parseDate(p));
      if (dates.length && dates.every(Boolean)) { setHasFormatError(false); setMonth(startOfDay(dates[dates.length - 1])); onSelect && onSelect(dates); return true; }
    } else {
      const d = parseDate(v);
      if (d) { setHasFormatError(false); setMonth(startOfDay(d)); onSelect && onSelect(d); return true; }
    }
    setHasFormatError(true);
    return false;
  };

  const hasError = error != null ? error : hasFormatError;
  const yearNow = today.getFullYear();
  const yFrom = fromYear != null ? fromYear : yearNow - 100;
  const yTo = toYear != null ? toYear : yearNow + 10;
  const years = [];
  for (let y = yFrom; y <= yTo; y++) years.push(y);
  const monthsShown = [];
  for (let i = 0; i < Math.max(1, numberOfMonths); i++) monthsShown.push(addMonths(month, i));

  const renderCaption = (m, i) => {
    if (captionLayout === 'dropdown') {
      return (
        <div className="hbx-cal-dropdowns">
          <select aria-label="Month" value={m.getMonth()} onChange={(e) => setMonth(new Date(m.getFullYear(), +e.target.value - i, 1))}>
            {MONTHS_SHORT.map((name, mi) => <option key={name} value={mi}>{name}</option>)}
          </select>
          <select aria-label="Year" value={m.getFullYear()} onChange={(e) => setMonth(new Date(+e.target.value, m.getMonth() - i, 1))}>
            {years.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      );
    }
    return <span className="hbx-cal-label">{m.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>;
  };

  const renderMonth = (m, i) => {
    const grid = buildGrid(m);
    const weeks = [];
    for (let w = 0; w < grid.length / 7; w++) weeks.push(grid.slice(w * 7, w * 7 + 7));
    return (
      <div key={i}>
        <div className="hbx-cal-nav">
          {i === 0 ? <button type="button" className="hbx-cal-nav-btn" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}><ChevronLeft /></button> : <span className="hbx-cal-nav-spacer"></span>}
          {renderCaption(m, i)}
          {i === monthsShown.length - 1 ? <button type="button" className="hbx-cal-nav-btn" aria-label="Next month" onClick={() => setMonth(addMonths(month, 1))}><ChevronRight /></button> : <span className="hbx-cal-nav-spacer"></span>}
        </div>
        <div className="hbx-cal-grid" data-weeknum={showWeekNumber || undefined}>
          {showWeekNumber ? <div className="hbx-cal-weekday"></div> : null}
          {WEEKDAYS.map((w) => <div key={w} className="hbx-cal-weekday">{w}</div>)}
          {weeks.map((week, wi) => (
            <React.Fragment key={wi}>
              {showWeekNumber ? <div className="hbx-cal-weeknum">{isoWeek(week.find((c) => !c.outside) ? week.find((c) => !c.outside).date : week[0].date)}</div> : null}
              {week.map((cell, ci) => (
                <button
                  key={ci}
                  type="button"
                  className="hbx-cal-day"
                  data-outside={cell.outside || undefined}
                  data-hidden={(cell.outside && !showOutsideDays) || undefined}
                  data-disabled={isDayDisabled(cell.date) || undefined}
                  data-today={isSameDay(cell.date, today) || undefined}
                  data-selected={isSelectedDay(cell.date) || undefined}
                  data-in-range={isInRange(cell.date) || undefined}
                  data-range-start={isRangeStart(cell.date) || undefined}
                  data-range-end={isRangeEnd(cell.date) || undefined}
                  onClick={() => handleDayClick(cell.date)}
                >
                  {cell.date.getDate()}
                </button>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div ref={wrapRef} className={cx('hbx-cal-wrap', className)} style={style}>
      <div className="hbx-cal-input-wrap">
        <span className="hbx-cal-icon"><CalendarGlyph /></span>
        <Input
          className="hbx-cal-input"
          value={inputValue}
          aria-invalid={hasError || undefined}
          placeholder={mode === 'range' ? 'DD/MM/YYYY - DD/MM/YYYY' : 'DD/MM/YYYY'}
          onClick={() => setOpen((o) => !o)}
          onChange={(e) => { setInputValue(e.target.value); setHasFormatError(false); setOpen(false); onInputChange && onInputChange(e); }}
          onBlur={() => parseAndApply()}
          onKeyDown={(e) => { if (e.key === 'Enter') parseAndApply(); }}
          {...props}
        />
      </div>
      {hasFormatError ? <span role="alert" className="hbx-cal-error">{formatErrorMessage}</span> : null}
      {open && (
        <div className="hbx-cal-popover">
          <div className="hbx-cal-months">{monthsShown.map(renderMonth)}</div>
        </div>
      )}
    </div>
  );
}

export { Calendar };
