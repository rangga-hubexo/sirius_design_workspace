Trail showing the current page's position in a hierarchy. The last item is `Breadcrumb.Page` (plain text, current page — not a link); everything before it is `Breadcrumb.Link`.

```jsx
<Breadcrumb>
  <Breadcrumb.List>
    <Breadcrumb.Item><Breadcrumb.Link href="/">Home</Breadcrumb.Link></Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item><Breadcrumb.Link href="/projects">Projects</Breadcrumb.Link></Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item><Breadcrumb.Page>Nordic Tower Phase 2</Breadcrumb.Page></Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>
```

Use `Breadcrumb.Ellipsis` in place of a middle item to collapse a long trail.
