import type { HTMLAttributes } from 'react';
import type { TenderState } from '../tender-state-badge/TenderStateBadge';

export interface ProcurementItemProject { id: string; name: string; city?: string | null; countryCode?: string | null }

export interface ProcurementItemCardData {
  id: string;
  /** Empty title falls back to "Tender for {project.name}". */
  title: string;
  /** ISO date. Missing → "Date not set"; past → "Passed"; tomorrow → "Tomorrow"; else yyyy-MM-dd. */
  tenderDeadline?: string | null;
  state: 'DRAFT' | 'PUBLISHED' | 'CLOSED' | string;
  /** Owner sees the received-bids count. */
  isOwner: boolean;
  /** Shows the secondary "Invited" badge instead of the tender state. */
  hasPendingInvitation?: boolean;
  contacts: { id: string; firstName?: string | null; lastName?: string | null; jobTitle?: string | null; email: string; phone?: string | null }[];
  tenders: { id: string; state: TenderState; tendererCompanyId: string }[];
}

export interface ProcurementItemCardProps extends HTMLAttributes<HTMLElement> {
  /** 'default': contact · deadline · [received bids] · state badge. 'small': contact · deadline only. */
  variant?: 'small' | 'default';
  project?: ProcurementItemProject;
  procurementItem: ProcurementItemCardData;
  /** Default variant: show the project name under the title. */
  showProjectTitle?: boolean;
  /** Builds the link under /projects/{id}/tenders/… when true (default), /procurements/… otherwise. */
  projectScoped?: boolean;
  /** Overrides the derived link. Drafts link to …/edit. */
  href?: string;
  /** The viewer's company ids — picks their own tender's state for the badge before falling back to an accepted one. */
  currentUserCompanyIds?: string[];
}

export function ProcurementItemCard(props: ProcurementItemCardProps): any;
