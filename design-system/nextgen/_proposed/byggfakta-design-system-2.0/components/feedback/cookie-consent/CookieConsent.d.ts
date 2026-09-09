export interface CookieConsentTexts {
  title?: string;
  descriptionPrefix?: string;
  policyLink?: string;
  accept?: string;
  decline?: string;
}

export interface CookieConsentProps {
  variant?: 'default' | 'small';
  policyUrl?: string;
  texts?: CookieConsentTexts;
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
}

export function CookieConsent(props: CookieConsentProps): any;
