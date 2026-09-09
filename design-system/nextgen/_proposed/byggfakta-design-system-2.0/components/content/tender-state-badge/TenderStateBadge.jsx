import * as React from 'react';
import { Badge } from '../../core/badge/Badge.jsx';
import { IconCheck } from '../../shared/icons.js';
import { STRINGS, normalizeState } from '../../shared/card-data.js';

/* frontend/src/components/tender-state-badge.tsx, 1:1. Accepts the GraphQL
   enum value ('DECLINED_BY_OWNER') or its TS member name ('DeclinedByOwner'). */
const VARIANT = { DRAFT: 'secondary', SUBMITTED: 'default', ACCEPTED: 'default', AWARDED: 'default', DECLINED_BY_OWNER: 'destructive', DECLINED_BY_TENDERER: 'destructive' };

function TenderStateBadge({ state, ...props }) {
  const s = normalizeState(state);
  const label = STRINGS.tender[s];
  if (!label) return null;
  return <Badge variant={VARIANT[s]} data-tender-state={s} {...props}>{s === 'ACCEPTED' ? <IconCheck size={12} /> : null}{label}</Badge>;
}

export { TenderStateBadge };
