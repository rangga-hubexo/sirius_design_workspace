Custom dropdown select (click-to-open popover, not a native `<select>`). Closes on outside click, Escape, or selecting an item.

```jsx
<Select value={sort} onValueChange={setSort}>
  <Select.Trigger><Select.Value placeholder="Sort by" /></Select.Trigger>
  <Select.Content>
    <Select.Item value="relevance">Relevance</Select.Item>
    <Select.Item value="date">Date</Select.Item>
  </Select.Content>
</Select>
```

`Select.Trigger` takes `size="sm"` for the 32px-tall variant. `Select.Label` adds a small caption row inside the popover for grouped options.
