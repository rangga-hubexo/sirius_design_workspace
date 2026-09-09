Edge-anchored slide-over panel with a scrim, for a secondary task without leaving the page (filters, a record's detail, a form). Defaults to sliding in from the right.

```jsx
<Sheet open={open} onOpenChange={setOpen}>
  <Sheet.Trigger asChild><Button>Filters</Button></Sheet.Trigger>
  <Sheet.Content side="right">
    <Sheet.Header>
      <Sheet.Title>Filters</Sheet.Title>
      <Sheet.Description>Narrow down the project list.</Sheet.Description>
    </Sheet.Header>
    <Sheet.Footer><Button>Apply</Button></Sheet.Footer>
  </Sheet.Content>
</Sheet>
```

Hand-built port: renders in place (no React portal) and has no focus trap or scroll lock — for a page-level implementation add those in the consuming app. Use `Dialog` instead for a centered, non-edge-anchored modal.
