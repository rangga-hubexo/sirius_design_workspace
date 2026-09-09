import * as React from 'react';
import { cx } from '../../shared/style-utils.js';
import { Avatar } from '../avatar/Avatar.jsx';
import { Body } from '../text/Body.jsx';
import { Caption } from '../text/Caption.jsx';
import { CopyButton } from '../copy-button/CopyButton.jsx';
import { STRINGS, formatPhoneNumber, hasDisplayableContactInfo } from '../../shared/card-data.js';

/* frontend/src/components/contacts/contact-with-role.tsx, 1:1.
   Renders nothing unless the person has a name AND a phone or email — a name
   alone is not a contact. Copy clicks stop propagation so the row can sit
   inside a linked card. */
function ContactWithRole({ contact, className, style, ...props }) {
  if (!contact || !hasDisplayableContactInfo(contact)) return null;
  const fullName = [contact.firstName, contact.lastName].filter(Boolean).join(' ');
  const phone = contact.phone ? formatPhoneNumber(contact.phone) : null;
  const initials = [contact.firstName && contact.firstName[0], contact.lastName && contact.lastName[0]].filter(Boolean).join('').toUpperCase();
  const stop = (e) => { e.stopPropagation(); e.preventDefault(); };
  return (
    <div data-slot="contact-with-role" className={cx('hbx-contact-with-role', className)} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 16, rowGap: 4, fontFamily: 'var(--font-sans)', color: 'var(--foreground)', ...style }} {...props}>
      <Avatar background="info"><Caption color="info">{initials}</Caption></Avatar>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Body size="sm" weight="medium" text={fullName} />
        <Body size="sm" color="muted" text={contact.role || STRINGS.noRole} />
      </div>
      <div style={{ gridColumn: 2, gridRow: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {phone && phone.forDisplay ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Body size="sm" text={phone.forDisplay} />
            <CopyButton value={phone.forCalling} tooltipLabel={STRINGS.copyPhone} successMessage={STRINGS.copied} onClick={stop} />
          </div>
        ) : null}
        {contact.email ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Body size="sm" lines={1} text={contact.email} style={{ wordBreak: 'break-all' }} />
            <CopyButton value={contact.email} tooltipLabel={STRINGS.copyEmail} successMessage={STRINGS.copied} onClick={stop} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { ContactWithRole };
