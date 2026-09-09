The shipped top bar: sticky header (hides on scroll-down, 32px protection gradient below), rail trigger on mobile, and the universal search — a 44px pill Input that opens a results panel from three characters.

```jsx
<Sidebar.Provider>
  <Sidebar>…</Sidebar>
  <Sidebar.Inset>
    <UtilityBar>
      <UtilityBar.Search value={query} onChange={setQuery} onSubmit={goToFirstList}>
        <UtilityBar.SearchSection kind="companies" totalCount={12} loading={loading} onShowMore={goToCompanies}>
          {companies.map((c) => <UtilityBar.CompanySearchCard key={c.id} href={`/companies/${c.id}`} legalName={c.legalName} logo={c.logo} projectRoles={c.roles} />)}
        </UtilityBar.SearchSection>
        <UtilityBar.SearchSection kind="tenders" totalCount={3} loading={loading} onShowMore={goToTenders}>
          {tenders.map((t) => <UtilityBar.ProcurementItemSearchCard key={t.id} href={t.href} title={t.title} projectName={t.projectName} />)}
        </UtilityBar.SearchSection>
        <UtilityBar.SearchSection kind="projects" totalCount={48} loading={loading} onShowMore={goToProjects}>
          {projects.map((p) => <UtilityBar.ProjectSearchCard key={p.id} href={`/projects/${p.id}`} name={p.name} city={p.city} categoryGroupCode={p.categoryGroupCode} />)}
        </UtilityBar.SearchSection>
      </UtilityBar.Search>
    </UtilityBar>
    <main>…</main>
  </Sidebar.Inset>
</Sidebar.Provider>
```

`<UtilityBar />` alone renders the bar with the default search and no sections — the resting look. The bar carries its own 16px/12px padding; render it before the page's padding wrapper, as the first child of `Sidebar.Inset`. The breadcrumb is not part of the bar — the page renders `Breadcrumb` under it.

Section order follows the page: the current domain's section first (companies page → companies first). Highlighting of the matched substring is automatic from the query; pass `query` to override. Selecting a result closes the panel.

`sticky={false}` renders the bare strip (repo: `UtilityBar` without `Topnav`) for pages that own their own header behaviour.
