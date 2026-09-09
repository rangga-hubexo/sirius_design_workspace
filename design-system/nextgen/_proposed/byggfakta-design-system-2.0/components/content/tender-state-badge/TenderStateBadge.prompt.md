The status label for a tender, mapping the `TenderState` enum to a `Badge` exactly as the frontend's `tender-state-badge.tsx` does.

```jsx
<TenderStateBadge state="SUBMITTED" />
<TenderStateBadge state="ACCEPTED" />   // primary, with a check: "Awarded & accepted"
<TenderStateBadge state="DECLINED_BY_OWNER" />   // destructive "Declined"
```

Never hand-build the mapping with a bare `Badge` — the two declined states share one label on purpose, and Accepted is the only state with an icon. Unknown states render nothing.
