import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Card } from '../../layout/card/Card.jsx';
import { Separator } from '../../layout/separator/Separator.jsx';
import { Avatar } from '../avatar/Avatar.jsx';
import { Badge } from '../../core/badge/Badge.jsx';
import { Button } from '../../core/button/Button.jsx';
import { Body } from '../text/Body.jsx';
import { Heading } from '../text/Heading.jsx';
import { Tooltip } from '../../overlays/tooltip/Tooltip.jsx';
import { Skeleton } from '../../feedback/skeleton/Skeleton.jsx';
import { ContactSection } from '../contact-section/ContactSection.jsx';
import { IconMapPin, IconWallet, IconUsers, IconPlus, IconCheck } from '../../shared/icons.js';
import { STRINGS, getAddressLabels, getProjectRoleLabels, formatRevenue, formatEmployees } from '../../shared/card-data.js';

/* frontend/src/components/cards/company-card/*, 1:1. Four variants behind one
   `variant` prop exactly as index.tsx switches them. The save button is the
   source's SaveCompanyButton (Plus → Check, never a bookmark); the dropdown
   it opens is app logic, so here it fires `onSave`.

   Hover choreography (cardHoverStyle="default"): the card fills --card-hover
   and drops its border, badges go white to stay visible; hovering a button
   inside hands the hover back — card reverts, button takes --card-hover. The
   contact variant keys the hand-back on [data-interactive-button] only, so
   the copy buttons inside ContactWithRole don't flicker the card. */
injectCSS('hbx-company-card-css', `
.hbx-company-card-link{display:block;height:100%;text-decoration:none;color:inherit}
.hbx-cc--hover{border-color:var(--border);transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)}
.hbx-cc--hover:hover{border-color:transparent;background:var(--card-hover)}
.hbx-cc--hover:hover [data-slot=badge]{background:var(--background)}
.hbx-cc--btn:hover:has(button:hover){border-color:var(--border);background:var(--card)}
.hbx-cc--btn:hover:has(button:hover) [data-slot=badge]{background:var(--secondary)}
.hbx-cc--btn .hbx-btn:hover:not(:disabled){background:var(--card-hover)}
.hbx-cc--ib:hover:has([data-interactive-button]:hover){border-color:var(--border);background:var(--card)}
.hbx-cc--ib:hover:has([data-interactive-button]:hover) [data-slot=badge]{background:var(--secondary)}
.hbx-cc-list{display:grid;grid-template-columns:auto 1fr auto;align-items:center;column-gap:24px;row-gap:12px}
.hbx-cc-list-xl{display:none}
@media (min-width:1280px){.hbx-cc-list{grid-template-columns:auto 2fr 1fr 1.5fr 1fr 1fr auto}.hbx-cc-list-xl{display:flex;align-items:center}.hbx-cc-list-xl--block{display:block}}
`);

const muted = { color: 'var(--muted-foreground)' };

/* frontend/src/components/text-group.tsx */
function TextGroup({ labels = [], tooltipLabel, maxVisible = 1 }) {
  const visible = labels.slice(0, maxVisible);
  const remaining = labels.length - visible.length;
  return (
    <div style={{ display: 'flex', minWidth: 0, alignItems: 'center', gap: 6 }}>
      <Body color="muted" lines={1} text={visible.join(', ')} />
      {remaining > 0 ? (
        <Tooltip>
          <Tooltip.Trigger asChild><span style={{ flexShrink: 0, display: 'inline-flex' }}><Badge variant="secondary">+{remaining}</Badge></span></Tooltip.Trigger>
          <Tooltip.Content>{tooltipLabel || labels.join(', ')}</Tooltip.Content>
        </Tooltip>
      ) : null}
    </div>
  );
}

/* frontend/src/components/label-group.tsx */
function LabelGroup({ labels = [], maxVisible = 2, icon, className, style }) {
  const visible = labels.slice(0, maxVisible).map((l) => l.label).join(', ');
  const remaining = labels.length - maxVisible;
  return (
    <div className={className} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, ...style }}>
      {icon}
      <Body text={remaining > 0 ? `${visible} + ${remaining}` : visible} color="muted" />
    </div>
  );
}

/* frontend/src/components/badge-group.tsx */
function BadgeGroup({ badges = [], variant = 'default', remainingCountVariant = 'secondary', icon, maxVisible = 2 }) {
  const visible = badges.slice(0, maxVisible);
  const remaining = badges.length - maxVisible;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      {icon}
      {visible.map(({ label, key }) => <Badge key={key} variant={variant}>{label}</Badge>)}
      {remaining > 0 ? <Badge variant={remainingCountVariant}>+{remaining}</Badge> : null}
    </div>
  );
}

function CompanyAvatar({ logo }) {
  return (
    <Avatar background="placeholder" borderRadius="small">
      <Avatar.Image src={logo || undefined} />
      <Avatar.Fallback style={{ background: 'transparent' }} />
    </Avatar>
  );
}

function SaveCompanyButton({ company, onSave, className, style, ...rest }) {
  const saved = !!company.isSaved;
  return (
    <div className={className} style={{ display: 'inline-flex', ...style }} onClick={(e) => e.stopPropagation()}>
      <Button variant="select" size="icon" aria-label={STRINGS.listActions} isSelected={saved} onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSave && onSave(company, e); }} data-testid="save-company-button" {...rest}>
        {saved ? <IconCheck size={16} style={{ fill: 'none' }} /> : <IconPlus size={16} />}
      </Button>
    </div>
  );
}

function NameBlock({ company, assignedRoles }) {
  return (
    <div style={{ display: 'flex', minWidth: 0, flexDirection: 'column', gap: 2, alignSelf: 'center' }}>
      <Heading as="h4" lines={1} text={company.legalName} data-testid="company-card-name" />
      {assignedRoles && assignedRoles.length > 0 ? <TextGroup labels={assignedRoles} tooltipLabel={STRINGS.assignedRoles(assignedRoles.join(', '))} /> : null}
    </div>
  );
}

function HeaderSection({ company, assignedRoles, showSaveIcon, onSave }) {
  return (
    <div style={{ display: 'grid', alignItems: 'center', gap: 8, gridTemplateColumns: showSaveIcon ? 'auto 1fr auto' : 'auto 1fr' }}>
      <CompanyAvatar logo={company.logo} />
      <NameBlock company={company} assignedRoles={assignedRoles} />
      {showSaveIcon ? <SaveCompanyButton company={company} onSave={onSave} /> : null}
    </div>
  );
}

function AddressLine({ workplaces }) {
  const addresses = getAddressLabels(workplaces);
  if (addresses.length > 0) return <LabelGroup icon={<IconMapPin size={15} style={muted} />} labels={addresses} maxVisible={1} />;
  return <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IconMapPin size={15} style={muted} /><Body text={STRINGS.addressNotSet} color="muted" /></div>;
}

function RoleBadges({ workplaces, maxVisible }) {
  const roles = getProjectRoleLabels(workplaces);
  if (roles.length > 0) return <BadgeGroup badges={roles} variant="secondary" remainingCountVariant="secondary" maxVisible={maxVisible} />;
  return <Badge variant="secondary">{STRINGS.noPreferredRoles}</Badge>;
}

function MainSection({ workplaces, showProjectRoleLabels }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <AddressLine workplaces={workplaces} />
      {showProjectRoleLabels ? <div style={{ minHeight: 56 }}><RoleBadges workplaces={workplaces} /></div> : null}
    </div>
  );
}

function SegmentationSection({ segmentation }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
      <Body size="sm" lines={1} text={`${STRINGS.revenue}: ${formatRevenue(segmentation)}`} />
      <Body size="sm" lines={1} text={`${STRINGS.employees}: ${formatEmployees(segmentation)}`} />
    </div>
  );
}

function CompanyCard({ variant = 'default', company, contacts = [], showSaveIcon, assignedRoles, cardHoverStyle = 'default', showProjectRoleLabels = false, href, onSave, onShowAll, className, style, ...props }) {
  const link = href || `/companies/${company.id}`;
  const hover = cardHoverStyle === 'default';
  const wrap = (card) => <a className="hbx-company-card-link" href={link}>{card}</a>;

  if (variant === 'small') {
    return wrap(
      <Card data-testid="company-card-small" className={cx('hbx-company-card', hover && 'hbx-cc--hover hbx-cc--btn', className)} style={style} {...props}>
        <Card.Content style={{ display: 'grid', alignItems: 'center', gap: 8, gridTemplateColumns: showSaveIcon ? 'auto 1fr auto' : 'auto 1fr' }}>
          <CompanyAvatar logo={company.logo} />
          <NameBlock company={company} assignedRoles={assignedRoles} />
          {showSaveIcon ? <SaveCompanyButton company={company} onSave={onSave} /> : null}
        </Card.Content>
      </Card>
    );
  }

  if (variant === 'list') {
    const addresses = getAddressLabels(company.workplaces);
    const roles = getProjectRoleLabels(company.workplaces);
    return wrap(
      <Card data-testid="company-card-list" className={cx('hbx-company-card', hover && 'hbx-cc--hover hbx-cc--btn', className)} style={style} {...props}>
        <Card.Content className="hbx-cc-list">
          <CompanyAvatar logo={company.logo} />
          <div style={{ display: 'flex', minWidth: 0, flexDirection: 'column', gap: 2 }}>
            <Heading as="h4" lines={1} text={company.legalName} data-testid="company-card-name" />
            {assignedRoles && assignedRoles.length > 0 ? <TextGroup labels={assignedRoles} tooltipLabel={STRINGS.assignedRoles(assignedRoles.join(', '))} /> : null}
          </div>
          {addresses.length > 0
            ? <div className="hbx-cc-list-xl hbx-cc-list-xl--block"><LabelGroup icon={<IconMapPin size={15} style={muted} />} labels={addresses} maxVisible={1} /></div>
            : <div className="hbx-cc-list-xl" style={{ gap: 4 }}><IconMapPin size={15} style={muted} /><Body text={STRINGS.addressNotSet} color="muted" /></div>}
          {showProjectRoleLabels ? <div className="hbx-cc-list-xl hbx-cc-list-xl--block">{roles.length > 0 ? <BadgeGroup badges={roles} variant="secondary" remainingCountVariant="secondary" maxVisible={1} /> : <Badge variant="secondary">{STRINGS.noPreferredRoles}</Badge>}</div> : null}
          <div className="hbx-cc-list-xl" style={{ gap: 6 }}><IconWallet size={15} style={muted} /><Body size="sm" lines={1} text={formatRevenue(company.segmentation)} /></div>
          <div className="hbx-cc-list-xl" style={{ gap: 6 }}><IconUsers size={15} style={muted} /><Body size="sm" lines={1} text={formatEmployees(company.segmentation)} /></div>
          <SaveCompanyButton company={company} onSave={onSave} style={{ justifySelf: 'end' }} />
        </Card.Content>
      </Card>
    );
  }

  const isContact = variant === 'contact';
  return wrap(
    <Card data-testid="company-card" className={cx('hbx-company-card', hover && 'hbx-cc--hover', hover && (isContact ? 'hbx-cc--ib' : 'hbx-cc--btn'), className)} style={{ height: '100%', ...style }} {...props}>
      <Card.Content style={{ display: 'flex', height: '100%', flexDirection: 'column', gap: 16 }}>
        <HeaderSection company={company} assignedRoles={assignedRoles} showSaveIcon={showSaveIcon} onSave={onSave} />
        <MainSection workplaces={company.workplaces} showProjectRoleLabels={showProjectRoleLabels} />
        <Separator />
        {isContact ? <ContactSection people={contacts} onShowAll={onShowAll} /> : <SegmentationSection segmentation={company.segmentation} />}
      </Card.Content>
    </Card>
  );
}

/* company-card-skeleton.tsx */
function CompanyCardSkeleton({ className, style, ...props }) {
  return (
    <Card data-slot="card-skeleton" className={className} style={{ gap: 16, padding: 24, ...style }} {...props}>
      <div style={{ display: 'flex', gap: 20 }}>
        <Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)' }} />
        <div style={{ display: 'flex', minWidth: 0, flex: 1, flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
          <Skeleton style={{ height: 20, width: '75%' }} />
          <Skeleton style={{ height: 16, width: '40%' }} />
        </div>
        <Skeleton style={{ width: 32, height: 32 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} />
          <Skeleton style={{ height: 20, width: '40%' }} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          <Skeleton style={{ height: 20, width: 144 }} />
          <Skeleton style={{ height: 20, width: 128 }} />
          <Skeleton style={{ height: 20, width: 40 }} />
        </div>
      </div>
      <Separator />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24 }}>
        <Skeleton style={{ height: 20, width: 112 }} />
        <Skeleton style={{ height: 20, width: 96 }} />
      </div>
    </Card>
  );
}

/* company-card-list-skeleton.tsx */
function CompanyCardListSkeleton({ className, style, ...props }) {
  return (
    <Card data-slot="card-skeleton" className={className} style={style} {...props}>
      <Card.Content className="hbx-cc-list">
        <Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Skeleton style={{ height: 20, width: '60%' }} />
          <Skeleton style={{ height: 16, width: '40%' }} />
        </div>
        <div className="hbx-cc-list-xl" style={{ gap: 4 }}><Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} /><Skeleton style={{ height: 16, width: 112 }} /></div>
        <div className="hbx-cc-list-xl" style={{ gap: 4 }}><Skeleton style={{ height: 20, width: 96, borderRadius: 'var(--radius-full)' }} /></div>
        <div className="hbx-cc-list-xl" style={{ gap: 6 }}><Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} /><Skeleton style={{ height: 16, width: 80 }} /></div>
        <div className="hbx-cc-list-xl" style={{ gap: 6 }}><Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} /><Skeleton style={{ height: 16, width: 64 }} /></div>
        <Skeleton style={{ width: 32, height: 32, flexShrink: 0 }} />
      </Card.Content>
    </Card>
  );
}

CompanyCard.Skeleton = CompanyCardSkeleton;
CompanyCard.ListSkeleton = CompanyCardListSkeleton;

export { CompanyCard, TextGroup, LabelGroup, BadgeGroup };
