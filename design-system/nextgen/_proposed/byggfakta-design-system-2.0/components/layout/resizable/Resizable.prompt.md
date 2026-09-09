Drag-to-resize split panes — a file browser + preview, a table with a resizable filter rail. Each `Panel` needs an explicit `id`; the `Handle` between two panels references both by id.

```jsx
<Resizable direction="horizontal" style={{ height: 320 }}>
  <Resizable.Panel id="a" defaultSize={30}>Sidebar</Resizable.Panel>
  <Resizable.Handle beforeId="a" afterId="b" />
  <Resizable.Panel id="b" defaultSize={70}>Content</Resizable.Panel>
</Resizable>
```

Give the group an explicit height (horizontal split) or width (vertical split) — panels flex within it, they don't create it.
