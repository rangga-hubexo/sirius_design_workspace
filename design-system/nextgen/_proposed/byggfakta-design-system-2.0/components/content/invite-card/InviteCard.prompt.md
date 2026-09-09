The company card used while inviting companies to a tender, ported 1:1 from the frontend's `invite-card`. The whole card is the click target; the action slot is a `Checkbox` that mirrors the selection, or a ghost X that removes the company from the invite list.

```jsx
<InviteCard company={c} actionType="select" isSelected={selected.has(c.id)} onClick={() => toggle(c.id)} />
<InviteCard company={c} actionType="removable" onRemove={remove} />
<InviteCard variant="small" company={c} actionType="removable" onRemove={remove} />
```

Same data shape and derived strings as `CompanyCard`; the differences are the source's — 16px header gap, 16px map-pin, base-size turnover/employees line, and no save button. `InviteCard.Skeleton` is the loading state.

Not for browsing companies — that is `CompanyCard`.
