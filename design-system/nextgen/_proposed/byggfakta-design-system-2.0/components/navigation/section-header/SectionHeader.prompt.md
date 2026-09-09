The heading strip above a content section: h2 and one optional "View all ›" link.

```jsx
<SectionHeader title="Most-linked companies" actionLabel="View all" actionHref="/companies" />
<SectionHeader title="Recent activity" as="h3" actions={<Select size="sm" …/>} />
```

The heading is always `--type-h3` (18px medium) whatever `as` you pass — the level is for the document outline, not for size. If a section needs a bigger heading it is a page header, not a section header; use `PageHeader`.

One action, one label. Two links here is a toolbar — put it in `actions`.
