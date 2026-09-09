import type { MouseEvent, HTMLAttributes } from 'react';
import type { ProcurementItemCardData } from '../procurement-item-card/ProcurementItemCard';

export interface OpportunityCardCompany { id: string; legalName: string }

export interface OpportunityCardProject {
  id: string;
  name: string;
  city?: string | null;
  countryCode?: string | null;
  /** Shown in the Client column; missing → "Not assigned". */
  client?: OpportunityCardCompany | null;
  /** Abbreviated with valueCurrency (or the country's currency); missing → "Not set". */
  projectBudget?: number | null;
  valueCurrency?: string | null;
  /** ISO date → "March 2027"; missing → "Not set". */
  constructionStart?: string | null;
  /** Shown last-first as "Name +N" so the client is not repeated. */
  involvedCompanies: { company: OpportunityCardCompany }[];
  /** When present, adds the "Tenders for the project" accordion across the row. */
  procurementItems?: ProcurementItemCardData[];
  isSaved?: boolean | null;
  buildingUses: { parent?: { code: string } | null }[];
  newMatch?: { isNewMatch: boolean } | null;
}

export interface OpportunityCardProps extends HTMLAttributes<HTMLElement> {
  project: OpportunityCardProject;
  /** A saved search is active: widens the grid for the "New" badge and mark-as-seen button, and enables the new-match state. */
  activeFilter?: boolean;
  onMarkAsSeen?: (projectId: string) => void;
  /** Fires from the bookmark. The source opens the save-to-folder dropdown here. */
  onSave?: (project: OpportunityCardProject, e: MouseEvent) => void;
  /** Title link. Defaults to /projects/{id}. */
  href?: string;
  /** Passed to the nested ProcurementItemCards for their state badge. */
  currentUserCompanyIds?: string[];
}

export interface OpportunityListHeaderProps extends HTMLAttributes<HTMLElement> {
  /** Must match the rows' activeFilter so the columns line up. */
  activeFilter?: boolean;
}

export function OpportunityCard(props: OpportunityCardProps): any;
export namespace OpportunityCard {
  function ListHeader(props: OpportunityListHeaderProps): any;
}
