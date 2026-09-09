import type { HTMLAttributes } from 'react';
import type { Company } from '../company-card/CompanyCard';

interface InviteCardBaseProps extends HTMLAttributes<HTMLDivElement> {
  /** Same shape as CompanyCard's company (search result). */
  company: Company;
  /** 'default': logo, name, address, roles, turnover/employees. 'small': logo + name row. */
  variant?: 'small' | 'default';
}
interface SelectableInviteCardProps extends InviteCardBaseProps {
  /** Checkbox in the action slot mirroring isSelected; the card's own onClick toggles it. */
  actionType: 'select';
  isSelected: boolean;
}
interface RemovableInviteCardProps extends InviteCardBaseProps {
  /** Ghost X button in the action slot. */
  actionType: 'removable';
  onRemove: (companyId: string) => void;
}
export type InviteCardProps = SelectableInviteCardProps | RemovableInviteCardProps;

export function InviteCard(props: InviteCardProps): any;
export namespace InviteCard {
  function Skeleton(props: HTMLAttributes<HTMLDivElement>): any;
}
