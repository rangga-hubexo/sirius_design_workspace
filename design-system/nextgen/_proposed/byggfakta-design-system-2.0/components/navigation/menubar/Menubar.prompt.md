Desktop-style horizontal menu bar — File/Edit/View navigation for dense, power-user surfaces. Click a menu open, then hover across the bar to switch between menus without re-clicking.

```jsx
<Menubar>
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item>New tab<Menubar.Shortcut>⌘T</Menubar.Shortcut></Menubar.Item>
      <Menubar.Separator/>
      <Menubar.Item variant="destructive">Close window</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>Edit</Menubar.Trigger>
    <Menubar.Content><Menubar.Item>Undo</Menubar.Item></Menubar.Content>
  </Menubar.Menu>
</Menubar>
```

Same item/checkbox/radio/sub API as `DropdownMenu` — the only difference is the horizontal multi-trigger bar and the hover-to-switch behavior.
