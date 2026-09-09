Top-level site/app navigation bar where some items open a panel of links beneath them.

```jsx
<NavigationMenu>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link href="#">Market intelligence<NavigationMenu.LinkDescription>Tender and project data</NavigationMenu.LinkDescription></NavigationMenu.Link>
        <NavigationMenu.Link href="#">Company insights</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item><NavigationMenu.Link topLevel href="#">Pricing</NavigationMenu.Link></NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu>
```

Divergence: the source (Radix) opens on hover with a shared sliding viewport; this port opens on click, one panel at a time, no shared-viewport slide — matches how every other menu in this system behaves (click-triggered, not hover).
