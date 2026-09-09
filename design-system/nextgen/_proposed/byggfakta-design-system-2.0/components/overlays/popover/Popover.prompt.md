Small floating panel anchored to a trigger — a compact form, an info card, secondary actions that don't need a full `Select`/`DropdownMenu` list structure.

```jsx
<Popover>
  <Popover.Trigger asChild><Button variant="secondary" size="icon" icon={<i data-lucide="info"/>} /></Popover.Trigger>
  <Popover.Content>Last synced 4 minutes ago.</Popover.Content>
</Popover>
```

Fixed 288px content width, matching the source. Use `Select` for a value-picking dropdown and `DropdownMenu` for a list of actions — `Popover` is freeform content.
