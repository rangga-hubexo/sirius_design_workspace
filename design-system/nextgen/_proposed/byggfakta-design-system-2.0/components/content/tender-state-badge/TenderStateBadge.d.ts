import type { HTMLAttributes } from 'react';

export type TenderState = 'DRAFT' | 'SUBMITTED' | 'ACCEPTED' | 'AWARDED' | 'DECLINED_BY_OWNER' | 'DECLINED_BY_TENDERER' | 'Draft' | 'Submitted' | 'Accepted' | 'Awarded' | 'DeclinedByOwner' | 'DeclinedByTenderer';

export interface TenderStateBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Draft → secondary "Draft"; Submitted/Awarded → primary; Accepted → primary with check "Awarded & accepted"; both Declined states → destructive "Declined". */
  state: TenderState;
}

export function TenderStateBadge(props: TenderStateBadgeProps): any;
