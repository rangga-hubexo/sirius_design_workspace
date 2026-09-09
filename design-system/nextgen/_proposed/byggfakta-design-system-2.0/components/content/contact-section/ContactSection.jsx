import * as React from 'react';
import { Avatar } from '../avatar/Avatar.jsx';
import { Body } from '../text/Body.jsx';
import { Button } from '../../core/button/Button.jsx';
import { ContactWithRole } from '../contact-with-role/ContactWithRole.jsx';
import { IconUserRound } from '../../shared/icons.js';
import { STRINGS, hasDisplayableContactInfo } from '../../shared/card-data.js';

/* frontend/src/components/contacts/contact-section.tsx, 1:1. Returns
   siblings, not a wrapper — the parent's flex column and gap space them, the
   same way the source relies on CardContent's gap-4. */
function ContactSection({ people = [], onShowAll }) {
  const displayable = people.filter((p) => hasDisplayableContactInfo(p));
  const primary = displayable[0];
  if (!primary) {
    return (
      <div data-slot="contact-section" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar background="info"><IconUserRound size={20} style={{ color: 'var(--info-foreground)' }} /></Avatar>
        <Body size="sm" color="muted" text={STRINGS.noContacts} />
      </div>
    );
  }
  return (
    <>
      <ContactWithRole contact={{ firstName: primary.firstName, lastName: primary.lastName, email: primary.email, phone: primary.phone, role: primary.jobTitle }} />
      {displayable.length > 1 ? (
        <Button variant="secondary" data-interactive-button="" onClick={(e) => { e.stopPropagation(); e.preventDefault(); onShowAll && onShowAll(e, displayable); }}>{STRINGS.showAllContacts}</Button>
      ) : null}
    </>
  );
}

export { ContactSection };
