Vertical stepper for a project or tender's status history. Steps at or before the active one are lit in the step's color; later steps are dimmed grey.

```jsx
<Timeline items={[
  { id: '1', title: 'Tender published', active: true },
  { id: '2', title: 'Submission deadline', description: 'Closes in 12 days' },
  { id: '3', title: 'Award decision', variant: 'information' },
]} />
```

`variant` on an item (or the whole `Timeline`) picks the dot/connector color: `default`/`secondary` (green), `information` (blue), `destructive`/`refused` (red — both map to the same `--destructive` token; this system has no separate published categorical red).
