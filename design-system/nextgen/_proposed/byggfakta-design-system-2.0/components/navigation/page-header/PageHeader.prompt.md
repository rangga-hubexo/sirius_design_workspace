Identity block at the top of a details page — category tile, title, location, bookmark, and up to four labeled facts.

```jsx
<PageHeader
  iconName="briefcase-business"
  title="Sustainable Office Building"
  subtitle="Stockholm, Sweden"
  saved={saved}
  onSave={() => setSaved(!saved)}
  fields={[
    { label: 'Client', value: 'Bonava' },
    { label: 'Budget', value: 'SEK 200M' },
    { label: 'Start date', value: 'March 2026' },
    { label: 'Involved companies', value: 'Skanska, PEAB, Veidekke, +3' },
  ]}
/>
```

Call `window.lucide.createIcons()` after mount when passing `iconName`.

Four fields is the design's measure on a 1088px content column — the 128px gap does not wrap, so five short facts or one long value will overflow. Put anything else in `actions` or below `children`.

`children` renders under the fields row: the project-details page passes its `Tabs` there so header and tab strip stay one block.
