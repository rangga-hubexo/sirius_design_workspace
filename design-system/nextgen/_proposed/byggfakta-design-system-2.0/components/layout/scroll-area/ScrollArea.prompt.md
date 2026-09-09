Scrollable region with a slim themed scrollbar instead of the browser default — a long list inside a fixed-height panel, a sidebar's content area.

```jsx
<ScrollArea style={{ height: 240 }}>
  {items.map((item) => <Row key={item.id} {...item} />)}
</ScrollArea>
```
