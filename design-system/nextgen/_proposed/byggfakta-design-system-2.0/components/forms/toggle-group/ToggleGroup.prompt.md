Joined row of toggle buttons sharing one border — text formatting controls, view-mode switches. `type="multiple"` lets several stay pressed at once (bold+italic); `type="single"` is exclusive.

```jsx
<ToggleGroup type="multiple" value={marks} onValueChange={setMarks}>
  <ToggleGroup.Item value="bold"><i data-lucide="bold"/></ToggleGroup.Item>
  <ToggleGroup.Item value="italic"><i data-lucide="italic"/></ToggleGroup.Item>
</ToggleGroup>
```
