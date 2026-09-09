A company as a linked card, ported 1:1 from the frontend's `company-card` family. One component, four variants:

```jsx
<CompanyCard company={company} showSaveIcon onSave={openListDropdown} />
<CompanyCard variant="small" company={company} assignedRoles={['General Contractor']} />
<CompanyCard variant="list" company={company} showProjectRoleLabels />
<CompanyCard variant="contact" company={company} contacts={company.workplaces[0].people} onShowAll={openDialog} />
```

`company` is the source's `Company` shape — `legalName`, `logo`, `isSaved`, `segmentation`, `workplaces` (addresses + preferred roles + people). Address, role badges, turnover and employee strings are derived exactly as the product derives them, including the "Not set" / "Address not set" / "No preferred roles" fallbacks.

The logo tile is a placeholder-mint `Avatar` with the image and an empty fallback — **no icon**, ever. The save button is `Plus` unsaved → `Check` saved (`Button variant="select" size="icon"`), never a bookmark; bookmarks belong to projects.

`variant="list"` shows the full seven-column row from 1280px and collapses to logo · name · save below, like the source's `xl:` breakpoint. `CompanyCard.Skeleton` and `CompanyCard.ListSkeleton` are the matching loading states.

For a dense stack of many companies use `EntityList`; for a person, `ContactWithRole`.
