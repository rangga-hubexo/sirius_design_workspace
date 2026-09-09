import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Badge } from '../../core/badge/Badge.jsx';
import { Body } from '../text/Body.jsx';
import { Caption } from '../text/Caption.jsx';
import { Heading } from '../text/Heading.jsx';
import { TenderStateBadge } from '../tender-state-badge/TenderStateBadge.jsx';
import { STRINGS, formatDeadline, normalizeState } from '../../shared/card-data.js';

/* frontend/src/components/cards/procurement-item-card/*, 1:1. The user-facing
   word is "tender"; ProcurementItem survives only as the code name. Not a Card
   — the source is a bordered <article> with the same radius and 24px padding.
   An accepted tender fills --select and loses its hover. */
injectCSS('hbx-procurement-item-card-css', `
.hbx-pic-link{display:block;text-decoration:none;color:inherit}
.hbx-pic{display:grid;grid-template-columns:.5fr 1fr;align-items:center;gap:36px;border-radius:var(--radius-xl);border:1px solid var(--border);padding:24px;background:var(--card);color:var(--card-foreground);box-sizing:border-box;transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)}
.hbx-pic--hover:hover{border-color:transparent;background:var(--card-hover)}
.hbx-pic--accepted{border-color:transparent;background:var(--select)}
`);

function TitleSection({ title, project, showProjectTitle = true }) {
  const heading = title || (project ? STRINGS.tenderForProject(project.name) : '');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Heading as="h4" lines={1} text={heading} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {project && showProjectTitle ? <Body size="sm" lines={1} text={project.name} /> : null}
        {project && project.city ? <Caption color="muted" text={`${project.city}${project.countryCode ? `, ${project.countryCode}` : ''}`} /> : null}
      </div>
    </div>
  );
}

function Fact({ label, value }) {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}><Caption text={label} color="muted" /><Body text={value} size="sm" /></div>;
}

function ProcurementContact({ contacts = [] }) {
  const c = contacts[0];
  const name = c ? `${c.firstName || ''} ${c.lastName || ''}`.trim() : STRINGS.noContact;
  return <Fact label={STRINGS.contact} value={name} />;
}

function TenderStatusBadge({ tenders = [], currentUserCompanyIds }) {
  const mine = currentUserCompanyIds ? tenders.find((t) => currentUserCompanyIds.includes(t.tendererCompanyId)) : undefined;
  const accepted = tenders.find((t) => normalizeState(t.state) === 'ACCEPTED');
  const state = (mine && mine.state) || (accepted && accepted.state);
  return state ? <TenderStateBadge state={state} /> : null;
}

function ProcurementItemCard({ variant = 'default', project, procurementItem, showProjectTitle, projectScoped = true, href, currentUserCompanyIds, className, style, ...props }) {
  const item = procurementItem;
  const isDraft = normalizeState(item.state) === 'DRAFT';
  const base = projectScoped && project && project.id ? `/projects/${project.id}/tenders/${item.id}` : `/procurements/${item.id}`;
  const link = href || (isDraft ? `${base}/edit` : base);
  const end = { alignSelf: 'center', justifySelf: 'end' };

  if (variant === 'small') {
    return (
      <a className="hbx-pic-link" href={link}>
        <article className={cx('hbx-pic hbx-pic--hover', className)} style={style} {...props}>
          <TitleSection title={item.title} project={project} />
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 3fr', gap: 36 }}>
            <ProcurementContact contacts={item.contacts} />
            <Fact label={STRINGS.deadline} value={formatDeadline(item.tenderDeadline)} />
          </div>
        </article>
      </a>
    );
  }

  const tenders = item.tenders || [];
  const hasAccepted = tenders.some((t) => normalizeState(t.state) === 'ACCEPTED');
  return (
    <a className="hbx-pic-link" href={link}>
      <article className={cx('hbx-pic', hasAccepted ? 'hbx-pic--accepted' : 'hbx-pic--hover', className)} style={style} {...props}>
        <TitleSection title={item.title} project={project} showProjectTitle={showProjectTitle} />
        <div style={{ display: 'grid', gridTemplateColumns: item.isOwner ? '1.5fr 1fr 1fr 1.5fr' : '1.5fr 2fr 1.5fr' }}>
          <ProcurementContact contacts={item.contacts} />
          <Fact label={STRINGS.deadline} value={formatDeadline(item.tenderDeadline)} />
          {item.isOwner ? <Fact label={STRINGS.receivedBids} value={String(tenders.length)} /> : null}
          {item.hasPendingInvitation
            ? <Badge variant="secondary" style={end}>{STRINGS.invited}</Badge>
            : <div style={end}><TenderStatusBadge tenders={tenders} currentUserCompanyIds={currentUserCompanyIds} /></div>}
        </div>
      </article>
    </a>
  );
}

export { ProcurementItemCard };
