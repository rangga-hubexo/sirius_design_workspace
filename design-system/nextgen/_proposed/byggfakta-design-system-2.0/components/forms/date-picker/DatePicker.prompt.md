Button-triggered popover calendar for picking one date — the standard form-field pattern (a button showing the chosen date opens a month grid).

```jsx
<DatePicker value={dueDate} onValueChange={setDueDate} placeholder="Submission deadline" />
```

For range or multiple-date selection, or an always-visible text-input trigger, use `Calendar` instead — this component is single-date, button-triggered only.
