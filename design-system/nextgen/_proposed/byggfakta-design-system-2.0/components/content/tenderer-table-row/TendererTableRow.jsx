import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Table } from '../../layout/table/Table.jsx';
import { Avatar } from '../avatar/Avatar.jsx';
import { Badge } from '../../core/badge/Badge.jsx';
import { Body } from '../text/Body.jsx';

/* One tenderer in a procurement's invite table (ported from the frontend's
   tenderers-table). The row itself is inert — the only interactive things are
   the action link and the optional delete control — so the row gets no href
   and the Table gives it no hover: a full-row hover would promise a click
   that goes nowhere.

   The action cell is a real <a> in the Button link-variant's clothes (the
   Button primitive renders <button>, and this action is navigation). The
   waiting state is the same slot as plain muted text, so the column reads as
   one thing in two tenses: "View tender" / "Waiting for tender". */
injectCSS('hbx-tenderer-table-row-css', `
.hbx-tenderer-row-link{display:inline-flex;align-items:center;gap:8px;font:var(--type-body-sm);font-weight:var(--font-weight-medium);color:var(--secondary-foreground);text-decoration:none;text-underline-offset:4px;white-space:nowrap}
.hbx-tenderer-row-link:hover{text-decoration:underline}
.hbx-tenderer-row-link svg{width:16px;height:16px;flex:none}
`);

function ArrowRight() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>;
}

function TendererTableRow({ companyName, logoUrl, logoFallback, statusLabel, statusVariant = 'secondary', contactName, budgetLabel, actionLabel, actionHref, showDeleteColumn, deleteAction, className, style, ...props }) {
  return (
    <Table.Row data-slot="tenderer-table-row" className={cx('hbx-tenderer-row', className)} style={style} {...props}>
      <Table.Cell>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Avatar size="large" borderRadius="medium" background="placeholder">
            <Avatar.Image src={logoUrl} />
            <Avatar.Fallback>{logoFallback}</Avatar.Fallback>
          </Avatar>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <Body as="span" text={companyName} size="sm" weight="medium" lines={2} style={{ maxWidth: '40ch', whiteSpace: 'normal', overflowWrap: 'break-word' }} />
            {statusLabel ? <Badge variant={statusVariant}>{statusLabel}</Badge> : null}
          </div>
        </div>
      </Table.Cell>
      <Table.Cell style={{ whiteSpace: 'normal', color: 'var(--foreground)' }}>{contactName}</Table.Cell>
      <Table.Cell style={{ whiteSpace: 'normal', color: 'var(--foreground)' }}>{budgetLabel}</Table.Cell>
      <Table.Cell style={{ textAlign: 'right' }}>
        {actionHref
          ? <a className="hbx-tenderer-row-link" href={actionHref}>{actionLabel}<ArrowRight /></a>
          : (actionLabel ? <span style={{ color: 'var(--muted-foreground)' }}>{actionLabel}</span> : null)}
      </Table.Cell>
      {showDeleteColumn ? <Table.Cell style={{ textAlign: 'right' }}>{deleteAction}</Table.Cell> : null}
    </Table.Row>
  );
}

export { TendererTableRow };
