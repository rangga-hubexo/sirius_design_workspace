Segmented single-select control (e.g. list/map view switch) with a sliding pill indicator behind the active item. The source drives the slide with a Framer Motion spring; this port measures the active item's box and animates `left`/`width` with a plain CSS transition — visually equivalent, no springy overshoot.

```jsx
<Toggle value={view} onValueChange={setView}>
  <ToggleItem value="list"><i data-lucide="list"/></ToggleItem>
  <ToggleItem value="map"><i data-lucide="map"/></ToggleItem>
</Toggle>
```
