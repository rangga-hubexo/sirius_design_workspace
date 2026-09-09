The tender row, ported 1:1 from the frontend's `procurement-item-card` (the code name keeps the old word; all copy says "tender").

```jsx
<ProcurementItemCard project={project} procurementItem={item} currentUserCompanyIds={me.companyIds} />
<ProcurementItemCard variant="small" project={project} procurementItem={item} />
```

A bordered `<article>` — not a `Card` — with title block on the left and a fact grid on the right: contact person, deadline, received bids (owner only), then the `TenderStateBadge` or the "Invited" badge. Deadline strings are the source's: "Date not set", "Passed", "Tomorrow", or `yyyy-MM-dd`.

An accepted tender fills `--select` and stops responding to hover; every other row uses the card-hover fill. Drafts link to the edit route.

Nested under a project row it sits inside `OpportunityCard`'s "Tenders for the project" accordion with `showProjectTitle={false}`.
