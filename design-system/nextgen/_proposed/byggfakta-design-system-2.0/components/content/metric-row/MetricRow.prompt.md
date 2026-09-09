A labelled share: name, count, and a `Progress` bar, in a fixed 62px row.

```jsx
{roles.map((r, i) => (
  <MetricRow key={r.label} label={r.label} count={`${r.count} projects`}
             value={r.share} divider={i < roles.length - 1} />
))}
```

Stack them directly — no gap. The 62px height and the inset rule are what make the stack a rhythm; adding `gap` breaks the divider into floating lines.

`value` is a percentage of the group total, not an absolute. Compute the share before passing it in.
