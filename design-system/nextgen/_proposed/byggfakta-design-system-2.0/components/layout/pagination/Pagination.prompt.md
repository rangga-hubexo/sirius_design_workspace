Page-number navigation. A kit of parts, not a number-range algorithm — build the page list (with ellipses for gaps) in the consuming view.

```jsx
<Pagination>
  <Pagination.Content>
    <Pagination.Item><Pagination.Previous href="#" /></Pagination.Item>
    <Pagination.Item><Pagination.Link href="#" isActive>1</Pagination.Link></Pagination.Item>
    <Pagination.Item><Pagination.Link href="#">2</Pagination.Link></Pagination.Item>
    <Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
    <Pagination.Item><Pagination.Next href="#" /></Pagination.Item>
  </Pagination.Content>
</Pagination>
```
