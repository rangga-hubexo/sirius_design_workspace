import type { HTMLAttributes } from 'react';

export interface ContactDetails {
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  phone?: string | null;
  /** Job title. Falls back to "No role assigned". */
  role?: string | null;
}

export interface ContactWithRoleProps extends HTMLAttributes<HTMLDivElement> {
  /** Renders nothing unless the person has a name and at least a phone or an email. */
  contact: ContactDetails;
}

export function ContactWithRole(props: ContactWithRoleProps): any;
