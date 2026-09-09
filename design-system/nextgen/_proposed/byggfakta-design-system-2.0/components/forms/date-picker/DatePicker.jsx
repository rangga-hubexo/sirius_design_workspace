import * as React from 'react';
import { injectCSS } from '../../shared/style-utils.js';
import { Popover } from '../../overlays/popover/Popover.jsx';
import { Button } from '../../core/button/Button.jsx';

injectCSS('hbx-dp-css', `
.hbx-dp-nav{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
.hbx-dp-nav button{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;border:0;background:transparent;color:var(--foreground);cursor:pointer}
.hbx-dp-nav button:hover{background:var(--accent)}
.hbx-dp-nav button svg{width:16px;height:16px}
.hbx-dp-label{font:var(--type-body-sm-medium);color:var(--foreground);text-transform:capitalize}
.hbx-dp-grid{display:grid;grid-template-columns:repeat(7,32px);gap:2px}
.hbx-dp-weekday{display:flex;align-items:center;justify-content:center;height:24px;font-size:11px;color:var(--muted-foreground)}
.hbx-dp-day{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:8px;border:0;background:transparent;font-size:13px;color:var(--foreground);cursor:pointer;box-sizing:border-box}
.hbx-dp-day:hover{background:var(--accent)}
.hbx-dp-day[data-outside=true]{color:var(--muted-foreground);opacity:.5}
.hbx-dp-day[data-today=true]{background:var(--accent);color:var(--accent-foreground)}
.hbx-dp-day[data-selected=true]{background:var(--primary);color:var(--primary-foreground)}
`);

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const isSameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => (d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : '');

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

function CalendarGlyph() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>; }
function ChevronLeft() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>; }
function ChevronRight() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>; }

function DatePicker({ value, onValueChange, placeholder = 'Pick a date', className, style, ...props }) {
  const [open, setOpen] = React.useState(false);
  const [month, setMonth] = React.useState(() => startOfDay(value || new Date()));
  const today = startOfDay(new Date());
  const grid = buildGrid(month);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button variant="secondary" icon={<CalendarGlyph />} className={className} style={{ justifyContent: 'flex-start', fontWeight: 'var(--font-weight-normal)', color: value ? 'var(--foreground)' : 'var(--muted-foreground)', ...style }} {...props}>
          {value ? fmt(value) : placeholder}
        </Button>
      </Popover.Trigger>
      <Popover.Content align="start" style={{ width: 'auto' }}>
        <div className="hbx-dp-nav">
          <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft /></button>
          <span className="hbx-dp-label">{month.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
          <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight /></button>
        </div>
        <div className="hbx-dp-grid">
          {WEEKDAYS.map((w) => <div key={w} className="hbx-dp-weekday">{w}</div>)}
          {grid.map((cell, i) => (
            <button key={i} type="button" className="hbx-dp-day" data-outside={cell.outside || undefined} data-today={isSameDay(cell.date, today) || undefined} data-selected={isSameDay(cell.date, value) || undefined} onClick={() => { onValueChange && onValueChange(cell.date); setOpen(false); }}>
              {cell.date.getDate()}
            </button>
          ))}
        </div>
      </Popover.Content>
    </Popover>
  );
}

export { DatePicker };
