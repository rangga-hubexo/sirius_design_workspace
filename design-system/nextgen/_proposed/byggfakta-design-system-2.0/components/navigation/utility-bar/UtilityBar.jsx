import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Sidebar } from '../../layout/sidebar/Sidebar.jsx';
import { Input } from '../../forms/input/Input.jsx';
import { Popover } from '../../overlays/popover/Popover.jsx';
import { Button } from '../../core/button/Button.jsx';
import { Badge } from '../../core/badge/Badge.jsx';
import { Avatar } from '../../content/avatar/Avatar.jsx';
import { Caption } from '../../content/text/Caption.jsx';
import { Heading } from '../../content/text/Heading.jsx';
import { Skeleton } from '../../feedback/skeleton/Skeleton.jsx';
import { BadgeGroup } from '../../content/company-card/CompanyCard.jsx';
import { IconSearch, IconX, IconMoveRight, projectCategoryIcon } from '../../shared/icons.js';

/* The shipped top bar, ported 1:1 from apps/frontend/src/components/topnav:

   - topnav.tsx      — <header> sticky at the top of the content column. Hides
                       on scroll-down (translate -100%), reappears on scroll-up
                       or within 64px of the top, never while focus is inside it.
                       A 32px background→transparent strip hangs below it so
                       content dissolves instead of clipping. 40px side margins
                       from 1280px up, matching the content column padding.
   - utility-bar.tsx — the strip itself: grid auto/1fr/auto, 16px/12px padding,
                       rail trigger (mobile only — a same-size spacer otherwise)
                       on the left, a matching spacer on the right so the search
                       stays centred. Nothing else lives in it: the breadcrumb is
                       rendered by the page, under the bar.
   - search-bar.tsx  — a real text Input in a 44px muted pill, 540px wide,
                       growing to 660px while focused or open. From three
                       characters it opens a results panel attached flush under
                       the input (the pill squares off into the panel's top edge)
                       over a black/40 backdrop — the one scrim in the product.

   Spacing kept verbatim (12px bar padding, 12px tender-row gap) — divergence
   #14 lists the card family's off-scale values as documented exceptions and
   these join them. Motion reads the tokens: the repo's `duration-300 ease-out`
   is a Tailwind default nobody picked (divergence #3). */
injectCSS('hbx-utility-bar-css', `
.hbx-topnav{position:sticky;top:0;z-index:30;background:var(--background);transition:transform var(--duration-slide) var(--ease-out)}
.hbx-topnav[data-hidden=true]{transform:translateY(-100%)}
@media (min-width:1280px){.hbx-topnav{margin:0 40px}}
.hbx-topnav-scrim{pointer-events:none;position:absolute;left:0;right:0;top:100%;height:32px;background:linear-gradient(to bottom,var(--background),transparent);transition:opacity var(--duration-slide) var(--ease-out)}
.hbx-topnav[data-hidden=true] .hbx-topnav-scrim{opacity:0}
.hbx-utility-bar{position:relative;display:grid;width:100%;grid-template-columns:auto 1fr auto;align-items:center;background:var(--background);padding:12px 16px;box-sizing:border-box;font-family:var(--font-sans)}
.hbx-utility-bar-cell{width:36px;height:36px;flex-shrink:0}
.hbx-utility-bar-center{display:flex;justify-content:center;min-width:0}
.hbx-search{position:relative;width:100%;max-width:540px;transition:max-width var(--duration-slide) var(--ease-out)}
.hbx-search--expanded{max-width:660px}
.hbx-search .hbx-popover{display:block;width:100%}
.hbx-search-backdrop{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity var(--duration-exit) var(--ease-out)}
.hbx-search-backdrop[data-open=true]{opacity:1;pointer-events:auto;transition-duration:var(--duration-enter)}
.hbx-search-anchor{position:relative;background:var(--background);border-radius:var(--radius-md);transition:border-radius var(--duration-slide) var(--ease-out)}
.hbx-search--open .hbx-search-anchor{z-index:50;border-radius:var(--radius-md) var(--radius-md) 0 0}
.hbx-search-icon{position:absolute;top:50%;left:16px;transform:translateY(-50%);color:var(--muted-foreground);pointer-events:none}
.hbx-search .hbx-input{height:44px;padding:0 40px;border:0;border-radius:var(--radius-full);background:var(--muted);transition:border-radius var(--duration-slide) var(--ease-out),background-color var(--duration-color) var(--ease-out),box-shadow var(--duration-color) var(--ease-out)}
.hbx-search--open .hbx-input{border-radius:var(--radius-md);background:var(--background)}
.hbx-search--open .hbx-input:focus{box-shadow:var(--shadow-xs)}
.hbx-search-reset{position:absolute;top:4px;right:12px;color:var(--muted-foreground)}
.hbx-search-reset:hover{color:var(--foreground)}
.hbx-search .hbx-popover-content{top:100%;left:0;width:100%;padding:0;border-top:0;border-radius:0 0 var(--radius-md) var(--radius-md);z-index:50}
.hbx-search-list{list-style:none;margin:0;padding:16px;overflow-y:auto}
.hbx-search-section-list{list-style:none;display:flex;flex-direction:column;gap:16px;margin:0;padding:8px 0}
.hbx-search-section-more{display:flex;justify-content:flex-end}
.hbx-search-empty{display:flex;flex-direction:column;gap:2px;padding-bottom:16px}
.hbx-search-card{display:flex;width:100%;gap:8px;border-radius:var(--radius-sm);text-decoration:none;color:inherit;box-sizing:border-box}
.hbx-search-card--company{align-items:center}
.hbx-search-card--tender{align-items:center;gap:12px}
.hbx-search-card-text{display:flex;flex-direction:column;gap:2px;align-self:center;min-width:0}
.hbx-search-card--company .hbx-search-card-text{gap:4px}
.hbx-search-card:hover .hbx-search-card-title{text-decoration:underline}
.hbx-search-card-match{display:flex;align-items:center;gap:4px}
.hbx-search-skeleton{display:flex;flex-direction:column;gap:16px;list-style:none}
.hbx-search-skeleton-row{display:flex;gap:8px}
.hbx-search-skeleton-col{display:flex;flex-direction:column;gap:4px;align-self:center}
@media (prefers-reduced-motion:reduce){.hbx-topnav,.hbx-topnav-scrim,.hbx-search,.hbx-search-backdrop,.hbx-search-anchor,.hbx-search .hbx-input{transition:none}}
`);

/* en locale, verbatim (public/locales/en/common.json + company.json). */
const STRINGS = {
  search: 'Search for projects, companies, or tenders',
  resetSearch: 'Reset search',
  openMenu: 'Open menu',
  companiesTitle: 'Companies',
  procurementItemsTitle: 'Tenders',
  projectsTitle: 'Projects',
  seeCompanyResults: 'See all company results',
  seeProcurementResults: 'See all tenders',
  seeProjectResults: 'See all project results',
  noResultsFound: 'No results for',
  noResultsSubheader: 'Adjust your search to find what you’re looking for.',
  notSet: 'Not set',
  client: 'Client',
  noProjectRoles: 'No preferred roles',
};
const MIN_SEARCH_LENGTH = 3;

/* hooks/use-hide-on-scroll.ts */
function useHideOnScroll({ enabled = true, threshold = 8, topOffset = 64, isSuppressed } = {}) {
  const [hidden, setHidden] = React.useState(false);
  const suppressedRef = React.useRef(isSuppressed);
  suppressedRef.current = isSuppressed;
  React.useEffect(() => {
    if (!enabled) { setHidden(false); return undefined; }
    let frame = 0;
    let lastY = window.scrollY;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if ((suppressedRef.current && suppressedRef.current()) || y <= topOffset) setHidden(false);
      else if (Math.abs(delta) >= threshold) setHidden(delta > 0);
    };
    const onScroll = () => { if (frame) return; frame = window.requestAnimationFrame(update); };
    frame = window.requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, [enabled, threshold, topOffset]);
  return hidden;
}

function UtilityBar({ sticky = true, hideOnScroll = true, scrim = true, hidden: hiddenProp, placeholder, searchProps, className, style, children, ...props }) {
  const headerRef = React.useRef(null);
  const autoHidden = useHideOnScroll({
    enabled: sticky && hideOnScroll && hiddenProp === undefined,
    isSuppressed: () => !!(headerRef.current && headerRef.current.contains(document.activeElement)),
  });
  const hidden = hiddenProp !== undefined ? !!hiddenProp : autoHidden;
  const barProps = sticky ? {} : { className: cx('hbx-utility-bar', className), style, ...props };
  const bar = (
    <div data-name="Utility Bar" className="hbx-utility-bar" {...barProps}>
      <div className="hbx-utility-bar-cell"><Sidebar.Trigger aria-label={STRINGS.openMenu} /></div>
      <div className="hbx-utility-bar-center">{children !== undefined && children !== null ? children : <UtilityBarSearch placeholder={placeholder} {...searchProps} />}</div>
      <div className="hbx-utility-bar-cell" aria-hidden="true"></div>
    </div>
  );
  if (!sticky) return bar;
  return (
    <header ref={headerRef} data-hidden={hidden ? 'true' : 'false'} className={cx('hbx-topnav', className)} style={style} {...props}>
      {bar}
      {scrim ? <div aria-hidden="true" className="hbx-topnav-scrim"></div> : null}
    </header>
  );
}

const SearchCtx = React.createContext({ term: '', close: () => {} });

/* search-bar.tsx + hooks/use-universal-search.ts. `expanded` is focus OR open;
   `open` needs three characters AND a focus that has not been dismissed. The
   fetch and routing live in the app — pass sections as children and drive
   `loading` / `totalCount` / `onShowMore` yourself. */
function UtilityBarSearch({ placeholder = STRINGS.search, value, defaultValue = '', onChange, onReset, onSubmit, open: openProp, onOpenChange, className, style, children, ...props }) {
  const [internalTerm, setInternalTerm] = React.useState(defaultValue);
  const term = value !== undefined ? value : internalTerm;
  const [focused, setFocused] = React.useState(false);
  const [internalOpen, setInternalOpen] = React.useState(false);
  const popoverOpen = openProp !== undefined ? !!openProp : internalOpen;
  const setPopoverOpen = (v) => { if (openProp === undefined) setInternalOpen(v); if (onOpenChange) onOpenChange(v); };
  const setTerm = (v) => { if (value === undefined) setInternalTerm(v); if (onChange) onChange(v); };
  const expanded = focused || popoverOpen;
  const isOpen = term.length >= MIN_SEARCH_LENGTH && popoverOpen;

  const handleChange = (e) => {
    const v = e.target.value;
    setTerm(v);
    if (v.length < MIN_SEARCH_LENGTH) { setPopoverOpen(false); return; }
    if (expanded) setPopoverOpen(true);
  };
  const close = () => setPopoverOpen(false);
  const reset = () => { setTerm(''); setPopoverOpen(false); if (onReset) onReset(); };
  const handleFocus = () => { setFocused(true); if (term.length >= MIN_SEARCH_LENGTH) setPopoverOpen(true); };
  const handleKeyDown = (e) => { if (e.repeat) return; if (e.key === 'Enter' && term.length > 2 && onSubmit) onSubmit(term); };
  const ctx = React.useMemo(() => ({ term, close }), [term, openProp, onOpenChange]);

  return (
    <div data-slot="search-bar" className={cx('hbx-search', expanded && 'hbx-search--expanded', isOpen && 'hbx-search--open', className)} style={style} {...props}>
      <Popover open={isOpen} onOpenChange={setPopoverOpen}>
        <div className="hbx-search-backdrop" data-open={isOpen ? 'true' : 'false'} onClick={close} aria-hidden="true"></div>
        <div className="hbx-search-anchor">
          <IconSearch size={16} className="hbx-search-icon" />
          <Input placeholder={placeholder} value={term} onChange={handleChange} onFocus={handleFocus} onBlur={() => setFocused(false)} onKeyDown={handleKeyDown} />
          {term ? <Button variant="ghost" className="hbx-search-reset" aria-label={STRINGS.resetSearch} icon={<IconX size={16} />} onClick={reset} /> : null}
        </div>
        <Popover.Content align="start">
          <SearchCtx.Provider value={ctx}><ul className="hbx-search-list">{children}</ul></SearchCtx.Provider>
        </Popover.Content>
      </Popover>
    </div>
  );
}

/* utils/highlight-match.tsx — <strong> is Medium in the product's globals.css. */
function highlightMatch(text, query) {
  const s = text == null ? '' : String(text);
  if (!query) return s;
  const index = s.toLowerCase().indexOf(String(query).toLowerCase());
  if (index === -1) return s;
  return <React.Fragment>{s.slice(0, index)}<strong style={{ fontWeight: 'var(--font-weight-medium)' }}>{s.slice(index, index + query.length)}</strong>{s.slice(index + query.length)}</React.Fragment>;
}

function useQuery(query) {
  const ctx = React.useContext(SearchCtx);
  return query !== undefined ? query : ctx.term;
}

/* search-sections.tsx → NoResultsFound */
function NoResultsFound({ searchTerm, className, style, ...props }) {
  const q = useQuery(searchTerm);
  return (
    <li className={cx('hbx-search-empty', className)} style={style} {...props}>
      <Heading as="h5" text={`${STRINGS.noResultsFound} "${q}"`} />
      <Caption as="p" text={STRINGS.noResultsSubheader} />
    </li>
  );
}

function SkeletonRows({ children }) {
  return <li className="hbx-search-skeleton" aria-hidden="true">{[0, 1, 2].map((i) => <React.Fragment key={i}>{children}</React.Fragment>)}</li>;
}
function ProjectSearchCardSkeleton() {
  return <SkeletonRows><div className="hbx-search-skeleton-row"><Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)' }} /><div className="hbx-search-skeleton-col"><Skeleton style={{ height: 16, width: 144 }} /><Skeleton style={{ height: 12, width: 80 }} /></div></div></SkeletonRows>;
}
function CompanySearchCardSkeleton() {
  return <SkeletonRows><div className="hbx-search-skeleton-row"><Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)' }} /><div className="hbx-search-skeleton-col"><Skeleton style={{ height: 16, width: 144 }} /><div style={{ display: 'flex', gap: 6 }}><Skeleton style={{ height: 20, width: 64, borderRadius: 'var(--radius-full)' }} /><Skeleton style={{ height: 20, width: 80, borderRadius: 'var(--radius-full)' }} /></div></div></div></SkeletonRows>;
}
function ProcurementItemSearchCardSkeleton() {
  return <SkeletonRows><div className="hbx-search-skeleton-col" style={{ alignSelf: 'stretch' }}><Skeleton style={{ height: 12, width: 96 }} /><Skeleton style={{ height: 16, width: 192 }} /></div></SkeletonRows>;
}

const SECTION_DEFAULTS = {
  companies: { title: STRINGS.companiesTitle, showMoreLabel: STRINGS.seeCompanyResults, SkeletonComp: CompanySearchCardSkeleton },
  procurementItems: { title: STRINGS.procurementItemsTitle, showMoreLabel: STRINGS.seeProcurementResults, SkeletonComp: ProcurementItemSearchCardSkeleton },
  projects: { title: STRINGS.projectsTitle, showMoreLabel: STRINGS.seeProjectResults, SkeletonComp: ProjectSearchCardSkeleton },
};

/* search-sections.tsx → SearchResultSection. `kind` supplies the shipped title,
   show-more label and skeleton; any of them can be overridden. The title gains
   "(count)" once loaded. Children are result cards; each gets its own <li>. */
function UtilityBarSearchSection({ kind, title, totalCount = 0, loading = false, showMoreLabel, onShowMore, skeleton, className, style, children, ...props }) {
  const d = SECTION_DEFAULTS[kind === 'tenders' ? 'procurementItems' : kind] || {};
  const label = title !== undefined ? title : d.title;
  const more = showMoreLabel !== undefined ? showMoreLabel : d.showMoreLabel;
  const items = React.Children.toArray(children).filter(Boolean);
  const hasResults = items.length > 0;
  const displayTitle = !loading && totalCount > 0 ? `${label} (${totalCount})` : label;
  const skel = skeleton !== undefined ? skeleton : (d.SkeletonComp ? <d.SkeletonComp /> : <ProjectSearchCardSkeleton />);
  return (
    <li data-slot="search-section" className={className} style={style} {...props}>
      <Caption as="span" text={displayTitle} color="muted" weight="medium" />
      <ul className="hbx-search-section-list">
        {loading ? skel : null}
        {!loading && !hasResults ? <NoResultsFound /> : null}
        {!loading && hasResults ? items.map((child, i) => (child.type === 'li' ? child : <li key={child.key != null ? child.key : i}>{child}</li>)) : null}
      </ul>
      {!loading && hasResults && more ? (
        <div className="hbx-search-section-more"><Button variant="ghost" size="sm" onClick={onShowMore}>{more}<IconMoveRight size={16} /></Button></div>
      ) : null}
    </li>
  );
}

function SearchCard({ href = '#', onClick, kind, avatar, className, style, children, ...props }) {
  const ctx = React.useContext(SearchCtx);
  return (
    <a href={href} className={cx('hbx-search-card', kind && `hbx-search-card--${kind}`, className)} style={style} onClick={(e) => { if (onClick) onClick(e); ctx.close(); }} {...props}>
      {avatar}
      <div className="hbx-search-card-text">{children}</div>
    </a>
  );
}

/* search-bar/project-search-card.tsx */
function ProjectSearchCard({ name, city, categoryGroupCode, matchedViaCompanyName, matchedViaCompanyRole, query, ...rest }) {
  const q = useQuery(query);
  return (
    <SearchCard kind="project" avatar={<Avatar background="muted" borderRadius="small" size="large">{projectCategoryIcon({ categoryGroupCode, size: 28 })}</Avatar>} {...rest}>
      <Heading as="h5" weight="normal" className="hbx-search-card-title">{highlightMatch(name, q)}</Heading>
      <Caption as="p" color="muted" text={city || STRINGS.notSet} />
      {matchedViaCompanyName ? (
        <div className="hbx-search-card-match">
          {matchedViaCompanyRole ? <Caption as="p" color="muted" text={`${matchedViaCompanyRole}:`} /> : null}
          <Badge variant="outline">{matchedViaCompanyName}</Badge>
        </div>
      ) : null}
    </SearchCard>
  );
}

/* search-bar/company-search-card.tsx */
function CompanySearchCard({ legalName, logo, projectRoles = [], query, ...rest }) {
  const q = useQuery(query);
  const badges = projectRoles.length
    ? projectRoles.map((r, i) => (typeof r === 'string' ? { label: r, key: r } : { label: r.name || r.label, key: r.id || r.key || `${i}` }))
    : [{ label: STRINGS.noProjectRoles, key: 'no-project-roles' }];
  return (
    <SearchCard kind="company" avatar={<Avatar background="placeholder" borderRadius="small" size="large"><Avatar.Image src={logo || undefined} alt="company logo" /></Avatar>} {...rest}>
      <Heading as="h5" weight="normal" className="hbx-search-card-title">{highlightMatch(legalName, q)}</Heading>
      <BadgeGroup badges={badges} variant="secondary" remainingCountVariant="secondary" />
    </SearchCard>
  );
}

/* search-bar/procurement-search-card.tsx — a tender, in product copy. */
function ProcurementItemSearchCard({ title, projectName, matchedViaCompanyName, query, ...rest }) {
  const q = useQuery(query);
  return (
    <SearchCard kind="tender" {...rest}>
      {projectName ? <Caption as="span" color="muted" text={projectName} /> : null}
      <Heading as="h5" weight="normal" className="hbx-search-card-title">{highlightMatch(title, q)}</Heading>
      {matchedViaCompanyName ? (
        <div className="hbx-search-card-match">
          <Caption as="span" color="muted" text={STRINGS.client} />
          <Badge variant="outline">{matchedViaCompanyName}</Badge>
        </div>
      ) : null}
    </SearchCard>
  );
}

ProjectSearchCard.Skeleton = ProjectSearchCardSkeleton;
CompanySearchCard.Skeleton = CompanySearchCardSkeleton;
ProcurementItemSearchCard.Skeleton = ProcurementItemSearchCardSkeleton;

UtilityBar.Search = UtilityBarSearch;
UtilityBar.SearchSection = UtilityBarSearchSection;
UtilityBar.ProjectSearchCard = ProjectSearchCard;
UtilityBar.CompanySearchCard = CompanySearchCard;
UtilityBar.ProcurementItemSearchCard = ProcurementItemSearchCard;
UtilityBar.NoResults = NoResultsFound;

export { UtilityBar, useHideOnScroll };
