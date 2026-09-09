import type { ReactNode, MouseEvent } from 'react';

export interface UtilityBarProps {
  /** Wrap the strip in the sticky <header> (repo: Topnav). false renders the bare strip. Default true. */
  sticky?: boolean;
  /** Translate the header out on scroll-down, back on scroll-up or within 64px of the top; never while focus is inside it. Default true. */
  hideOnScroll?: boolean;
  /** Controlled override for the hidden state — demos and tests. */
  hidden?: boolean;
  /** The 32px background→transparent strip under the header. Default true. */
  scrim?: boolean;
  /** Placeholder of the default search. Default "Search for projects, companies, or tenders". */
  placeholder?: string;
  /** Props forwarded to the default UtilityBar.Search. */
  searchProps?: UtilityBarSearchProps;
  /** Replaces the default search in the centre cell. */
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface UtilityBarSearchProps {
  placeholder?: string;
  /** Controlled query. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** The × button: clears the query and closes the panel. */
  onReset?: () => void;
  /** Enter with three or more characters — the app navigates to the first section's list. */
  onSubmit?: (value: string) => void;
  /** Controlled panel state. The panel only shows while the query has three or more characters. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** UtilityBar.SearchSection children. */
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface UtilityBarSearchSectionProps {
  /** Supplies the shipped title, show-more label and skeleton. `tenders` is an alias of `procurementItems`. */
  kind?: 'companies' | 'procurementItems' | 'tenders' | 'projects';
  title?: string;
  /** Appended as "(n)" once loaded. */
  totalCount?: number;
  loading?: boolean;
  showMoreLabel?: string;
  onShowMore?: () => void;
  /** Replaces the kind's skeleton while loading. */
  skeleton?: ReactNode;
  /** Result cards. Empty children render the "No results for" block. */
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

interface SearchCardBaseProps {
  href?: string;
  /** Selecting a result also closes the panel. */
  onClick?: (e: MouseEvent) => void;
  /** Override the highlighted substring; defaults to the current query. */
  query?: string;
  className?: string;
  style?: React.CSSProperties;
}

export interface ProjectSearchCardProps extends SearchCardBaseProps {
  name: string;
  /** Falls back to "Not set". */
  city?: string;
  /** Building-use group code (BUG-*) — picks the category glyph. */
  categoryGroupCode?: string;
  /** Shown as an outline badge when the project matched through a company. */
  matchedViaCompanyName?: string;
  /** Prefix caption for that badge, e.g. "Main contractor". */
  matchedViaCompanyRole?: string;
}

export interface CompanySearchCardProps extends SearchCardBaseProps {
  legalName: string;
  logo?: string;
  /** Preferred project roles — two visible, the rest as "+n". Empty shows "No preferred roles". */
  projectRoles?: Array<string | { id?: string; key?: string; name?: string; label?: string }>;
}

export interface ProcurementItemSearchCardProps extends SearchCardBaseProps {
  title: string;
  /** Caption above the title. */
  projectName?: string;
  /** Shown as "Client" + outline badge. */
  matchedViaCompanyName?: string;
}

/**
 * The shipped top bar (repo: Topnav + UtilityBar + SearchBar). Sticky header that hides on
 * scroll-down with a 32px protection gradient below; a rail trigger on mobile with a matching
 * spacer on the right so the search stays centred; a 44px pill Input, 540px wide, growing to
 * 660px while focused or open, with a results panel flush under it over a black/40 backdrop.
 * Render it inside Sidebar.Provider, before the page's own padding wrapper. The breadcrumb
 * is not part of it — the page renders that under the bar.
 */
export function UtilityBar(props: UtilityBarProps): any;
export namespace UtilityBar {
  export function Search(props: UtilityBarSearchProps): any;
  export function SearchSection(props: UtilityBarSearchSectionProps): any;
  export function ProjectSearchCard(props: ProjectSearchCardProps): any;
  export namespace ProjectSearchCard { export function Skeleton(): any; }
  export function CompanySearchCard(props: CompanySearchCardProps): any;
  export namespace CompanySearchCard { export function Skeleton(): any; }
  export function ProcurementItemSearchCard(props: ProcurementItemSearchCardProps): any;
  export namespace ProcurementItemSearchCard { export function Skeleton(): any; }
  /** The "No results for …" block a section renders when it has no children. */
  export function NoResults(props: { searchTerm?: string }): any;
}
