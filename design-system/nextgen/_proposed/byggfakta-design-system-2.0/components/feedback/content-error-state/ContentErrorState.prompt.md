Panel for "something failed to load" — a broken widget, a failed fetch — as opposed to `ContentEmptyState`'s "there's genuinely nothing here". Follows the same copy rule: state the fact, then the remedy, no blame.

```jsx
<ContentErrorState title="Couldn't load notifications" description="Check your connection and try again.">
  <Button size="sm" variant="secondary">Retry</Button>
</ContentErrorState>
```
