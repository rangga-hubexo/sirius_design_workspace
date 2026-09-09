Single-select radio group. Filled primary dot on selection, no border-color change.

```jsx
<RadioGroup value={sort} onValueChange={setSort}>
  <span><RadioGroup.Item value="relevance" id="r1" /><Label htmlFor="r1">Relevance</Label></span>
  <span><RadioGroup.Item value="date" id="r2" /><Label htmlFor="r2">Date</Label></span>
</RadioGroup>
```

`RadioGroup` only lays out its items (12px grid gap) — wrap each `Item` + `Label` pair yourself for the click-target row.
