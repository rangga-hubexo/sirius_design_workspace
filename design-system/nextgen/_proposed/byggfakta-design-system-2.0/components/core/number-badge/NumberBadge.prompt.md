Small pill-shaped counter — unread counts, notification tallies. Always a number or short numeral string, never prose.

```jsx
<NumberBadge>3</NumberBadge>
<NumberBadge variant="secondary">12</NumberBadge>
<Button variant="ghost" size="icon" icon={<i data-lucide="bell"/>} />
```

Pair with an icon or tab label, not standalone.

Inside `Tabs.Trigger`, write the default variant on every trigger: primary is reserved for the active tab, and the tabs CSS demotes inactive ones to a neutral chip that never matches the tab-bar surface.
