A project as a linked card, ported 1:1 from the frontend's `project-card` family.

```jsx
<ProjectCard project={project} onSave={openFolderDropdown} />
<ProjectCard variant="list" project={project} onSave={openFolderDropdown} />
<ProjectCard variant="contact" project={project} contacts={people} companyName="Skanska Sverige AB" onShowAll={openDialog} />
```

`project` is the source's `Project` shape: `name`, `isSaved`, `constructionStart`/`constructionEnd` (→ "2026 - 2028"), `city`/`countryCode` (→ "Stockholm, SE"), `buildingUses[0].parent.code` (→ the category icon; unknown code falls back to the shovel). Missing values read "Not set".

The 40px muted category tile and the bookmark `SelectButton` are the source's `ProjectCategoryAvatar` and `SaveToFolderButton`. Facts sit at the bottom (`margin-top: auto`) so cards in a grid row align regardless of title length.

`ProjectCard.Skeleton` and `ProjectCard.ListSkeleton` are the loading states. For the search-results row with client, budget and start date, use `OpportunityCard`.
