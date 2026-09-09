The project row in Search results, ported 1:1 from the frontend's `opportunity-card` (the code name keeps the old word; copy says "project"). A borderless six-column grid — name · client · budget · start date · involved companies · save — with a matching column header.

```jsx
<OpportunityCard.ListHeader activeFilter={hasSavedSearch} />
{projects.map((p) => (
  <OpportunityCard key={p.id} project={p} activeFilter={hasSavedSearch} onMarkAsSeen={markSeen} onSave={openFolderDropdown} />
))}
```

Rows carry no border of their own; the list separates them. With `activeFilter` the grid widens for the new-match state: a row whose `newMatch.isNewMatch` is true fills `--active`, shows the primary "New" badge and an eye `SelectButton` to mark it seen. Projects with `procurementItems` get the "Tenders for the project" accordion across the full row, listing `ProcurementItemCard`s indented 24px.

Header and rows must share the same `activeFilter` value or the columns drift.
