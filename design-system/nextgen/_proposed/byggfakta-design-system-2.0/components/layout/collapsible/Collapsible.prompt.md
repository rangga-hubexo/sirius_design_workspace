Single show/hide section — the primitive `Accordion` is built on. Reach for `Accordion` when you have several sections; use `Collapsible` for one standalone "Show more" block.

```jsx
<Collapsible open={open} onOpenChange={setOpen}>
  <Collapsible.Trigger asChild><Button variant="ghost" size="sm">Show details</Button></Collapsible.Trigger>
  <Collapsible.Content>Extra content here.</Collapsible.Content>
</Collapsible>
```
