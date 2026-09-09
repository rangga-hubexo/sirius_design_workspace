A `Button` (`variant="select"`) that manages its own selected fill via explicit `onSelect`/`onUnselect` callbacks instead of a single toggle — for filter-chip rows where selection state lives in a parent (e.g. a Set of active category filters).

```jsx
<SelectButton icon={<i data-lucide="list"/>} isSelected={view==='list'} onSelect={() => setView('list')}>List</SelectButton>
```
