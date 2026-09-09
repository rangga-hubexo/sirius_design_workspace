Date picker: an editable text input (`DD/MM/YYYY`, calendar icon) that opens a month-grid popover. Ported from the source's `react-day-picker` wrapper — all its variants are implemented.

```jsx
<Calendar mode="single" selected={date} onSelect={setDate} />
<Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />
<Calendar mode="multiple" selected={dates} onSelect={setDates} />
<Calendar captionLayout="dropdown" fromYear={2000} toYear={2030} selected={d} onSelect={setD} />
<Calendar showWeekNumber disabled={(d) => d.getDay() === 0 || d.getDay() === 6} selected={d} onSelect={setD} />
```

Typing into the input works like the source: `DD/MM/YYYY` (ranges as `a - b`, multiples comma-separated) commits on blur or Enter and navigates the grid to the typed date; an unparseable value shows `formatErrorMessage` under the input and error-styles it. `error` forces that styling from outside (e.g. form validation).

Range selection is two clicks: first sets `{from, to: undefined}`, second commits and closes. Multiple mode toggles days and stays open — close by clicking outside.

`disabled` takes a predicate, a date list, or `{before, after}` bounds. `showOutsideDays={false}` hides the faded corner days instead of rendering them.

For the single-date button-triggered form-field pattern, use `DatePicker` instead.
