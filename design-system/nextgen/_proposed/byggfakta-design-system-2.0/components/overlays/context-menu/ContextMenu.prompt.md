Right-click menu, positioned at the cursor instead of anchored to a trigger button — everything else (items, checkboxes, radio groups, submenus) matches `DropdownMenu`'s API one-for-one.

```jsx
<ContextMenu>
  <ContextMenu.Trigger style={{padding:40,border:'1px dashed var(--border)'}}>Right-click this area</ContextMenu.Trigger>
  <ContextMenu.Content>
    <ContextMenu.Item>Back</ContextMenu.Item>
    <ContextMenu.Separator/>
    <ContextMenu.Item variant="destructive">Delete</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu>
```

Reuses `DropdownMenu`'s visual language on purpose — pick whichever matches the trigger gesture (click vs. right-click), not a different look.
