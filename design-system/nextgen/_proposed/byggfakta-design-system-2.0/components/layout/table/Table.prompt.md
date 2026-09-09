The data table — one component for projects, companies and tenders. The page writes the rows, so column sets are free; the table owns sorting, the sticky header, the sticky first column, scroll-edge fades, selection, loading and empty. The display-columns menu and pagination are composed next to it (`Popover` + `Checkbox`, `Pagination`), never inside.

```jsx
<Table selectable selected={ids} onSelectionChange={setIds} defaultSort={{key:'name', dir:'asc'}}
       empty={{title:'No projects yet', description:'Save a project from Search and it shows up here.', action:<Button variant="secondary">Search projects</Button>}}>
  <Table.Header>
    <Table.Row>
      <Table.Head sortKey="name" entity>Project</Table.Head>
      <Table.Head>Stage</Table.Head>
      <Table.Head sortKey="budget" align="right">Budget</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row rowId="p-1" href="project.html" isNew>
      <Table.EntityCell icon="hotel" title="Kvarteret Sågen bostäder" subtitle="Stockholm" href="project.html" badge="New" />
      <Table.Cell><Badge variant="active">Tender</Badge></Table.Cell>
      <Table.Cell sortValue={520} align="right">520 MSEK</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table>
```

- `Table.EntityCell` is the first column for projects and companies — `icon` (a Lucide name such as `hotel`, a `BUG-*` category code, an image URL, or a node), `title`, `subtitle`, `href`, `badge`. **Omit `icon` for companies**; the text block is unchanged. Tenders keep a plain `Table.Cell`.
- Sorting is uncontrolled. `sortKey` on a `Table.Head` renders the sort button (asc → desc → off, one column at a time, `aria-sort` on the `th`); body rows re-order by the same-index cell's `sortValue` (number, string or Date), falling back to its text. Empty values sort last in both directions. `defaultSort` seeds it, `onSortChange` only notifies. Cells must be direct children of `Table.Row` to be read.
- `Table.Row href` makes the whole row navigate (inner links, buttons and checkboxes still work; modifier-click opens a new tab). Keep a real link in the row — the `EntityCell` title — for keyboard and screen readers. Only rows with `href` or `onClick` get the hover pill: an inert row hovering would promise a click that goes nowhere.
- `selectable` adds the 40px `Checkbox` column and a select-all head (indeterminate when some rows are selected); `selected`/`onSelectionChange` are controlled by `rowId`. Selected rows fill `--muted`, flat.
- `loading` swaps the body for five `Skeleton` rows shaped by the header — `entity` on a `Table.Head` gives that column a 48px tile and two lines. `empty` renders `ContentEmptyState` under the header when the body has no rows.
- `stickyHeader`, `stickyFirstColumn` and `fade` default on. The pinned header sits 8px under the nearest sticky page header (measured; `stickyTop` overrides) and hides the page's `[data-header-gradient]` while pinned. Inside a scroll region it pins to that region's top.
- `size="md"`/`"lg"` raise the minimum row height (48 → 64 / 96). Numeric columns take `align="right"` on both head and cells.
