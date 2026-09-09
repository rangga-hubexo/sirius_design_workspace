Vertically-stacked expand/collapse sections, hairline-divided. `type="single"` (one open at a time) or `type="multiple"`.

```jsx
<Accordion type="single" defaultValue="opportunities">
  <Accordion.Item value="opportunities">
    <Accordion.Trigger>Opportunities</Accordion.Trigger>
    <Accordion.Content>Following, Discover, Archived</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="settings">
    <Accordion.Trigger>Settings</Accordion.Trigger>
    <Accordion.Content>...</Accordion.Content>
  </Accordion.Item>
</Accordion>
```
