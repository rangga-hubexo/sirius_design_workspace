Searchable select — a button trigger showing the current value, opening a filterable list. Use over plain `Select` once a list gets long enough that scanning beats scrolling.

```jsx
<Combobox
  options={[{value:'se',label:'Sweden'},{value:'no',label:'Norway'},{value:'dk',label:'Denmark'}]}
  value={country}
  onValueChange={setCountry}
  placeholder="Select country..."
  searchPlaceholder="Search country..."
/>
```

Built from this system's own `Popover` + `Command` + `Button` — not a new primitive, so it inherits their look for free.
