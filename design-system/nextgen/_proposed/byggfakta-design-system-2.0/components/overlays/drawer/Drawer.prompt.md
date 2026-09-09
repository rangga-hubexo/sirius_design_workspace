Bottom sheet for mobile/narrow viewports — same job as `Sheet` but anchored to the bottom edge with rounded top corners and a grab handle.

```jsx
<Drawer open={open} onOpenChange={setOpen}>
  <Drawer.Trigger asChild><Button>Open</Button></Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header><Drawer.Title>Sort by</Drawer.Title></Drawer.Header>
    <Drawer.Footer><Button>Done</Button></Drawer.Footer>
  </Drawer.Content>
</Drawer>
```

Divergence from source: the real component (`vaul`) supports drag-to-dismiss with rubber-band physics; this port is click/tap only (overlay click or `Drawer.Close` to dismiss) — visually equivalent at rest, not draggable.
