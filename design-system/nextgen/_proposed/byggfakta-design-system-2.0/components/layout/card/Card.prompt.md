Flat white surface, hairline border, 14px radius (`--radius-xl`) — the system's one card shape, used from list rows to detail panels.

```jsx
<Card>
  <Card.Header withAction>
    <Card.Title>Nordic Tower Phase 2</Card.Title>
    <Card.Description>Stockholm · Commercial</Card.Description>
    <Card.Action>
      <Button variant="ghost" size="icon" icon={<i data-lucide="more-horizontal"/>} />
    </Card.Action>
  </Card.Header>
  <Card.Content><Badge variant="active">Active tender</Badge></Card.Content>
  <Card.Footer><Button size="sm">Open project</Button></Card.Footer>
</Card>
```

`py="sm"` on `Card` and `px="sm"` on `Header`/`Content`/`Footer` shrink padding for denser lists — keep them in sync on one card. No drop shadow — hierarchy comes from the border and flat `--card` fill, per brand.
