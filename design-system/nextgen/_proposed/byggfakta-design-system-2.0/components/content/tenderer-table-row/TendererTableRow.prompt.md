One tenderer in a procurement's invite table — company identity, contact, budget, and the tender's state as an action. Ported from `apps/frontend` `tenderers-table` (`TendererTableRow`).

```jsx
<Table size="lg">
  <Table.Header>
    <Table.Row>
      <Table.Head>Company</Table.Head>
      <Table.Head>Contact</Table.Head>
      <Table.Head>Budget</Table.Head>
      <Table.Head><span className="sr-only">Actions</span></Table.Head>
      <Table.Head><span className="sr-only">Remove</span></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <TendererTableRow
      companyName="Nordström Bygg AB"
      logoFallback="NB"
      statusLabel="Tender received"
      statusVariant="information"
      contactName="Maja Ekström"
      budgetLabel="2 400 000 SEK"
      actionLabel="View tender"
      actionHref="#"
      showDeleteColumn
    />
    <TendererTableRow
      companyName="Berg & Dahl Entreprenad"
      logoFallback="BD"
      statusLabel="Invited"
      contactName="Johan Berg"
      budgetLabel="—"
      actionLabel="Waiting for tender"
      showDeleteColumn
      deleteAction={<Button variant="ghost" size="icon" aria-label="Remove tenderer" icon={<i data-lucide="trash-2"/>} />}
    />
  </Table.Body>
</Table>
```

State is expressed twice on purpose, and they must agree: the badge under the company name (`statusLabel`/`statusVariant`) and the action cell. `actionHref` present → arrow link ("View tender"); absent → `actionLabel` renders as muted waiting text. Badge variants in practice: `secondary` for Invited, `information` for Tender received, `active` for Awarded, `destructive` for Declined.

`showDeleteColumn` must match across every row in the table (and the header needs the extra `Table.Head`) — it exists so rows without a `deleteAction` still keep the columns aligned. Only rows the user may actually remove get a `deleteAction`.

Rows carry no `href`, so the Table gives them no hover — the row isn't clickable, only the link and delete control are.
