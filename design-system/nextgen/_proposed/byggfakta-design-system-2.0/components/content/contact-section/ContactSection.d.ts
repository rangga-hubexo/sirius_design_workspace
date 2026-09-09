import type { MouseEvent } from 'react';

export interface ContactPerson {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  phone?: string | null;
  jobTitle?: string | null;
}

export interface ContactSectionProps {
  /** People without a name plus phone/email are skipped; the first remaining one is shown. */
  people: ContactPerson[];
  /** Fires from the "Show all contacts" button, which only renders when more than one person is displayable. */
  onShowAll?: (e: MouseEvent, displayable: ContactPerson[]) => void;
}

export function ContactSection(props: ContactSectionProps): any;
