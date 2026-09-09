The contact block at the bottom of a `CompanyCard` or `ProjectCard` contact variant: the primary person as a `ContactWithRole`, a "Show all contacts" button when there are more, or the "No contacts assigned" empty row.

```jsx
<div style={{display:'flex',flexDirection:'column',gap:16}}>
  <ContactSection people={contacts} onShowAll={() => setDialogOpen(true)} />
</div>
```

It returns siblings, not a wrapper — put it inside a flex column with `gap: 16` (the card content already is one). `onShowAll` receives the click and the displayable people; the source opens `ContactsDialog` with them.
