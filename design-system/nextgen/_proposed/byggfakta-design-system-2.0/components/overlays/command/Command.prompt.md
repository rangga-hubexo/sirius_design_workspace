Searchable command palette — type to filter a flat list of actions/records. `Command.Item`'s `value` (falling back to its text) is matched against the input, case-insensitively.

```jsx
<Command.Dialog open={open} onOpenChange={setOpen}>
  <Command.Input />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Projects">
      <Command.Item value="Nordic Tower" onSelect={go}>Nordic Tower Phase 2</Command.Item>
    </Command.Group>
    <Command.Separator />
    <Command.Group heading="Actions">
      <Command.Item value="New project" onSelect={create}>New project<Command.Shortcut>⌘N</Command.Shortcut></Command.Item>
    </Command.Group>
  </Command.List>
</Command.Dialog>
```

Use `Command` alone (no `.Dialog`) to embed the palette inline instead of in a modal.
