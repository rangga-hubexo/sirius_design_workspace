The app shell's primary nav rail — the floating inset card the platform ships. 256px expanded, an 80px icon rail collapsed, an overlay drawer under 768px. Hover is `--sidebar-hover`, active is `--sidebar-accent` (mint).

```jsx
<Sidebar.Provider persistKey="sb-collapsed">
  <Sidebar>
    <Sidebar.Logo src="/assets/logo.svg" alt="Byggfakta" href="/" />
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton href="#" isActive iconName="file-search">Find projects</Sidebar.MenuButton>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Group>
      <Sidebar.Separator />
      <Sidebar.Group>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton href="#" iconName="bell">Alerts<Sidebar.MenuBadge>3</Sidebar.MenuBadge></Sidebar.MenuButton>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Separator />
    <Sidebar.Footer>
      <DropdownMenu>
        <DropdownMenu.Trigger asChild>
          <Sidebar.Account name="Anna Svensson" meta="PEAB Sverige" initials="AS" count={3} />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="start">…</DropdownMenu.Content>
      </DropdownMenu>
    </Sidebar.Footer>
  </Sidebar>
  <Sidebar.Inset>{/* page content — put <Sidebar.Trigger /> in its header */}</Sidebar.Inset>
</Sidebar.Provider>
```

**Motion.** Only three elements animate as layout: the rail's width and the group labels' `max-height`. Labels are clipped by the rail's own `overflow`, so they snap-and-fade — fading out in `--duration-color` but in over `--duration-slide` with a 60ms delay, so text never crosses the moving edge. Never re-implement the collapse by writing inline styles per node; it is all CSS off `data-state`.

**Responsive.** `Provider` watches a 767px media query. Below it the rail leaves the flow, slides in from the side over a backdrop (click or `Esc` to dismiss), and always shows full labels — the icon rail is a desktop affordance. `Sidebar.Trigger` is hidden above the breakpoint unless you pass `showOn="always"`.

**Collapsed labels.** In the 80px rail each `MenuButton` shows its label as a left-aligned `Tooltip` on the open side of the rail (`right`, or `left` when `side="right"`), and carries the label as its `aria-label`. `Sidebar` wraps its children in a `Tooltip.Provider`, so sweeping the rail delays once, not per item. Expanded — and on mobile, where labels are visible — there is no tooltip and no `title`.

**Footer menus** open upward and span the rail width automatically — the positioning ships with the component, so no per-page override block.

Not reimplemented: drag-to-resize rail, nested `MenuSub` items, `MenuAction`/`MenuSkeleton`.
