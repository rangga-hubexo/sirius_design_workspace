A stack of linked entities with a hover fill and self-managing dividers.

```jsx
<EntityList rows={companies.map(c => ({
  href: c.url, logo: c.logoUrl, name: c.name,
  meta: c.role, trailing: `${c.projects} projects`,
}))} />

<EntityList>
  <EntityList.Row href="/c/skanska" initials="SK" name="Skanska Nya Hem AB" meta="Developer" trailing="42 projects" />
  <EntityList.Row href="/c/ncc" initials="NC" name="NCC Sverige AB" meta="Main contractor" trailing="31 projects" />
</EntityList>
```

**Rows must be direct children of one `EntityList`.** The rule above a hovered row is hidden with `:has(+ .row:hover)`; wrapping rows individually, or splitting a list across two mounts, silently breaks that and leaves a line cutting through the hover fill.

Rows bleed 10px past the list's own edge (negative margin) so the fill clears the text. Inside a `Card.Content` that is already what you want — don't add compensating padding.
