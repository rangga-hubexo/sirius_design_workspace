import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Accordion } from '../../layout/accordion/Accordion.jsx';
import { Avatar } from '../avatar/Avatar.jsx';
import { Badge } from '../../core/badge/Badge.jsx';
import { SelectButton } from '../../forms/select-button/SelectButton.jsx';
import { Body } from '../text/Body.jsx';
import { Caption } from '../text/Caption.jsx';
import { Heading } from '../text/Heading.jsx';
import { ProcurementItemCard } from '../procurement-item-card/ProcurementItemCard.jsx';
import { IconBookmark, IconEye, projectCategoryIcon } from '../../shared/icons.js';
import { STRINGS, formatCurrency, formatMonthYear } from '../../shared/card-data.js';

/* frontend/src/components/cards/opportunity-card/*, 1:1. The project row in
   Search results: a borderless <article> grid — rows are separated by the
   list, not by the row — with an optional "New" match state (mint fill, badge,
   mark-as-seen) and a collapsible list of the project's tenders spanning the
   full width. `OpportunityCard.ListHeader` is the matching column header. */
injectCSS('hbx-opportunity-card-css', `
.hbx-oc{display:grid;grid-template-columns:3fr 1fr 1fr 1fr 1fr 36px;column-gap:48px;row-gap:14px;padding:24px;box-sizing:border-box;color:var(--foreground);font-family:var(--font-sans)}
.hbx-oc--filter{grid-template-columns:3fr 64px 1fr 1fr 1fr 1fr 80px}
.hbx-oc--new{background:var(--active)}
.hbx-oc-title a{color:inherit;text-decoration:none}
.hbx-oc-header{display:grid;grid-template-columns:3fr 1fr 1fr 1fr 1fr 36px;column-gap:48px;border-bottom:1px solid var(--border);padding:0 24px}
.hbx-oc-header--filter{grid-template-columns:3fr 64px 1fr 1fr 1fr 1fr 80px}
.hbx-oc-header>p{padding:12px 0}
.hbx-oc .hbx-accordion-item{display:flex;flex-direction:column;gap:10px;border-bottom:0}
.hbx-oc .hbx-accordion-trigger{flex-direction:row-reverse;justify-content:flex-end;align-items:center;gap:6px;padding:0;color:var(--secondary-foreground)}
.hbx-oc .hbx-accordion-chevron{margin-top:0;color:inherit}
.hbx-oc .hbx-accordion-content-body{padding:0}
.hbx-oc-tenders{display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:0}
.hbx-oc-tenders>li{padding-left:24px}
`);

function ProcurementAccordion({ project, procurementItems, currentUserCompanyIds }) {
  if (!procurementItems || procurementItems.length === 0) return null;
  return (
    <Accordion type="single" collapsible style={{ gridColumn: '1 / -1' }}>
      <Accordion.Item value="procurement">
        <Accordion.Trigger>{STRINGS.connectedTenders}</Accordion.Trigger>
        <Accordion.Content>
          <ul className="hbx-oc-tenders">
            {procurementItems.map((item) => <li key={item.id}><ProcurementItemCard project={project} procurementItem={item} showProjectTitle={false} currentUserCompanyIds={currentUserCompanyIds} /></li>)}
          </ul>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}

function OpportunityCard({ project, activeFilter, onMarkAsSeen, onSave, href, currentUserCompanyIds, className, style, ...props }) {
  const { id, name, city, countryCode, client, projectBudget, valueCurrency, constructionStart, involvedCompanies = [], procurementItems, isSaved, buildingUses = [] } = project;
  const legalName = (client && client.legalName) || STRINGS.notAssigned;
  const budget = projectBudget ? formatCurrency({ value: projectBudget, currency: valueCurrency, countryCode }) : STRINGS.notSet;
  const start = constructionStart ? (formatMonthYear(constructionStart) || '') : STRINGS.notSet;
  // Reversed so the client is not the first involved company shown.
  const reversed = [...involvedCompanies].reverse();
  const others = reversed.length - 1;
  const firstCompany = (reversed[0] && reversed[0].company && reversed[0].company.legalName) || STRINGS.notAssigned;
  const involvedText = `${firstCompany}${others > 0 ? ` +${others}` : ''}`;
  const first = buildingUses[0];
  const categoryGroupCode = (first && first.parent && first.parent.code) || undefined;
  const isNewMatch = !!activeFilter && !!(project.newMatch && project.newMatch.isNewMatch);
  const link = href || `/projects/${id}`;
  const markSeen = () => { if (isNewMatch && onMarkAsSeen) onMarkAsSeen(id); };
  const center = { alignSelf: 'center' };

  return (
    <article data-testid="project-card" className={cx('hbx-oc', activeFilter && 'hbx-oc--filter', isNewMatch && 'hbx-oc--new', className)} style={style} {...props}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, gridColumn: activeFilter && !isNewMatch ? 'span 2' : undefined }}>
        <Avatar borderRadius="small" style={{ alignItems: 'center', justifyContent: 'center', background: isNewMatch ? 'var(--background)' : undefined }}>{projectCategoryIcon({ categoryGroupCode, size: 20 })}</Avatar>
        <div style={{ display: 'flex', minWidth: 0, flexDirection: 'column', justifyContent: 'center', gap: 2 }}>
          <Heading as="h4" lines={1} className="hbx-oc-title"><a href={link} onClick={markSeen}>{name}</a></Heading>
          {city ? <Body size="sm" text={`${city}${countryCode ? `, ${countryCode}` : ''}`} /> : null}
        </div>
      </div>
      {isNewMatch ? <Badge variant="default" style={{ maxWidth: 64, alignSelf: 'center', justifySelf: 'end' }}><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{STRINGS.newMatch}</span></Badge> : null}
      <Body size="sm" lines={1} text={legalName} style={center} />
      <Body size="sm" lines={1} text={budget} style={center} />
      <Body size="sm" lines={1} text={start} style={center} />
      <Body size="sm" lines={1} text={involvedText} style={center} />
      <div style={activeFilter ? { alignSelf: 'center', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8 } : center}>
        {isNewMatch && onMarkAsSeen ? <SelectButton size="icon" icon={<IconEye size={16} />} isSelected={false} aria-label={STRINGS.markAsSeen} title={STRINGS.markAsSeen} onSelect={() => onMarkAsSeen(id)} /> : null}
        <SelectButton isSelected={!!isSaved} size="icon" icon={<IconBookmark size={16} />} aria-label={isSaved ? STRINGS.unsave : STRINGS.save} data-testid="save-opportunity-button" onClick={(e) => onSave && onSave(project, e)} />
      </div>
      <ProcurementAccordion project={{ id, name, city, countryCode }} procurementItems={procurementItems} currentUserCompanyIds={currentUserCompanyIds} />
    </article>
  );
}

/* headers/opportunity-list-header-discover.tsx */
function OpportunityListHeader({ activeFilter, className, style, ...props }) {
  const H = STRINGS.header;
  return (
    <header className={cx('hbx-oc-header', activeFilter && 'hbx-oc-header--filter', className)} style={style} {...props}>
      <Caption color="muted" text={H.name} style={activeFilter ? { gridColumn: 'span 2' } : undefined} />
      <Caption color="muted" text={H.client} />
      <Caption color="muted" text={H.budget} />
      <Caption color="muted" text={H.startDate} />
      <Caption color="muted" text={H.involvedCompanies} />
    </header>
  );
}

OpportunityCard.ListHeader = OpportunityListHeader;

export { OpportunityCard };
