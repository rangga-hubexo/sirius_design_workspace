1px hairline rule. `orientation="vertical"` needs an explicit height from its flex/grid parent to render (a 1px-wide, 100%-tall line has no intrinsic size).

```jsx
<Separator />
<div style={{display:'flex', height:24, alignItems:'center', gap:12}}>
  <span>Filters</span><Separator orientation="vertical" /><span>Sort</span>
</div>
```
