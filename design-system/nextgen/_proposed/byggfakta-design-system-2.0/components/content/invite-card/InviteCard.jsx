import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Card } from '../../layout/card/Card.jsx';
import { Separator } from '../../layout/separator/Separator.jsx';
import { Avatar } from '../avatar/Avatar.jsx';
import { Badge } from '../../core/badge/Badge.jsx';
import { Button } from '../../core/button/Button.jsx';
import { Checkbox } from '../../forms/checkbox/Checkbox.jsx';
import { Body } from '../text/Body.jsx';
import { Heading } from '../text/Heading.jsx';
import { Skeleton } from '../../feedback/skeleton/Skeleton.jsx';
import { LabelGroup, BadgeGroup } from '../company-card/CompanyCard.jsx';
import { IconMapPin, IconX } from '../../shared/icons.js';
import { STRINGS, getAddressLabels, getProjectRoleLabels, formatRevenue, formatEmployees } from '../../shared/card-data.js';

/* frontend/src/components/cards/invite-card/*, 1:1. The company card used
   when picking companies to invite to a tender: the card itself is the click
   target (pass onClick), and the action slot is either a Checkbox mirroring
   `isSelected` or a ghost X that removes the company. */
injectCSS('hbx-invite-card-css', `
.hbx-invite-card{cursor:pointer;transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)}
.hbx-invite-card:hover{border-color:transparent;background:var(--card-hover)}
.hbx-invite-card:hover [data-slot=badge]{background:var(--background)}
`);

const muted = { color: 'var(--muted-foreground)' };

function InviteCardHeader({ legalName, logo, actionSlot }) {
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <Avatar background="placeholder" borderRadius="small"><Avatar.Image src={logo || undefined} /><Avatar.Fallback style={{ background: 'transparent' }} /></Avatar>
      <div style={{ display: 'flex', flex: 1, minWidth: 0, flexDirection: 'column', gap: 2, alignSelf: 'center' }}><Heading as="h4" lines={1} text={legalName} data-testid="company-card-name" /></div>
      {actionSlot}
    </div>
  );
}

function InviteCardInfo({ workplaces }) {
  const roles = getProjectRoleLabels(workplaces);
  const addresses = getAddressLabels(workplaces);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {addresses.length > 0
        ? <LabelGroup icon={<IconMapPin size={16} style={muted} />} labels={addresses} maxVisible={1} />
        : <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><IconMapPin size={16} style={muted} /><Body text={STRINGS.addressNotSet} color="muted" /></div>}
      <div style={{ minHeight: 56 }}>
        {roles.length > 0 ? <BadgeGroup badges={roles} variant="secondary" remainingCountVariant="secondary" /> : <Badge variant="secondary">{STRINGS.noPreferredRoles}</Badge>}
      </div>
    </div>
  );
}

function InviteCard({ company, variant = 'default', actionType, isSelected, onRemove, className, style, ...cardProps }) {
  const actionSlot = actionType === 'select'
    ? <Checkbox checked={!!isSelected} aria-label={company.legalName} style={{ cursor: 'pointer' }} />
    : actionType === 'removable'
      ? <Button variant="ghost" size="icon" aria-label={`Remove ${company.legalName}`} onClick={(e) => { e.stopPropagation(); onRemove && onRemove(company.id); }}><IconX size={16} /></Button>
      : null;

  if (variant === 'small') {
    return (
      <Card className={className} style={style} {...cardProps}>
        <Card.Content><InviteCardHeader legalName={company.legalName} logo={company.logo} actionSlot={actionSlot} /></Card.Content>
      </Card>
    );
  }
  return (
    <Card data-testid="company-card" className={cx('hbx-invite-card', className)} style={style} {...cardProps}>
      <Card.Content style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <InviteCardHeader legalName={company.legalName} logo={company.logo} actionSlot={actionSlot} />
        <InviteCardInfo workplaces={company.workplaces || []} />
        <Separator />
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <Body lines={1} text={`${STRINGS.revenue}: ${formatRevenue(company.segmentation)}`} />
          <Body lines={1} text={`${STRINGS.employees}: ${formatEmployees(company.segmentation)}`} />
        </div>
      </Card.Content>
    </Card>
  );
}

/* invite-card-skeleton.tsx */
function InviteCardSkeleton({ className, style, ...props }) {
  return (
    <Card className={className} style={{ gap: 16, padding: 24, ...style }} {...props}>
      <div style={{ display: 'flex', gap: 20 }}>
        <Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)' }} />
        <div style={{ display: 'flex', minWidth: 0, flex: 1, flexDirection: 'column', justifyContent: 'center', gap: 8 }}><Skeleton style={{ height: 20, width: '75%' }} /><Skeleton style={{ height: 16, width: '40%' }} /></div>
        <Skeleton style={{ width: 32, height: 32 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} /><Skeleton style={{ height: 20, width: '40%' }} /></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}><Skeleton style={{ height: 20, width: 144 }} /><Skeleton style={{ height: 20, width: 128 }} /><Skeleton style={{ height: 20, width: 40 }} /></div>
      </div>
      <Separator />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24 }}><Skeleton style={{ height: 20, width: 112 }} /><Skeleton style={{ height: 20, width: 96 }} /></div>
    </Card>
  );
}

InviteCard.Skeleton = InviteCardSkeleton;

export { InviteCard };
