Action menu anchored to a trigger — row overflow menus, toolbar "more" buttons.

```jsx
<DropdownMenu>
  <DropdownMenu.Trigger asChild><Button variant="ghost" size="icon" icon={<i data-lucide="more-horizontal"/>} /></DropdownMenu.Trigger>
  <DropdownMenu.Content align="end">
    <DropdownMenu.Item>Rename<DropdownMenu.Shortcut>⌘R</DropdownMenu.Shortcut></DropdownMenu.Item>
    <DropdownMenu.CheckboxItem checked={pinned} onCheckedChange={setPinned}>Pinned</DropdownMenu.CheckboxItem>
    <DropdownMenu.Separator />
    <DropdownMenu.Item variant="destructive">Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

Nested submenus (`Sub`/`SubTrigger`/`SubContent` in the source) aren't ported — keep menus one level deep.
