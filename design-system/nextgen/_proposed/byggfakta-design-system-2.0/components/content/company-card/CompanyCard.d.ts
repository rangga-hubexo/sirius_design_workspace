import type { ReactElement, MouseEvent, HTMLAttributes } from 'react';
import type { ContactPerson } from '../contact-section/ContactSection';

export interface Workplace {
  isHeadquarters?: boolean;
  preferredProjectRoles?: { id: string; name: string }[];
  addresses?: { country: { name: string }; addressData: { adminLevel2?: string | null } }[];
  people?: ContactPerson[];
}

export interface Company {
  id: string;
  legalName: string;
  logo?: string | null;
  isSaved: boolean;
  segmentation?: { revenue?: number | null; revenueCurrency?: string | null; employeeCountCategory?: string | null } | null;
  workplaces: Workplace[];
}

export interface CompanyCardProps extends HTMLAttributes<HTMLDivElement> {
  /** 'default': logo, name, address, roles, turnover/employees. 'small': logo + name row. 'list': one wide table-like row (full columns from 1280px). 'contact': default with the primary contact instead of segmentation. */
  variant?: 'default' | 'small' | 'list' | 'contact';
  company: Company;
  /** Contact variant only. */
  contacts?: ContactPerson[];
  /** Renders the Plus/Check save button (list variant always shows it). */
  showSaveIcon?: boolean;
  /** Roles this company has on the current project, shown under the name with a +N tooltip badge. */
  assignedRoles?: string[];
  /** 'default' is the hover fill choreography; 'none' keeps the card static. */
  cardHoverStyle?: 'default' | 'none';
  /** Shows the preferred-role badges (56px reserved row). */
  showProjectRoleLabels?: boolean;
  /** Link target for the whole card. Defaults to /companies/{id}. */
  href?: string;
  /** Fires from the save button. The source opens the company-list dropdown here. */
  onSave?: (company: Company, e: MouseEvent) => void;
  /** Contact variant: the "Show all contacts" button. */
  onShowAll?: (e: MouseEvent, displayable: ContactPerson[]) => void;
}

export interface TextGroupProps { labels: string[]; tooltipLabel?: string; maxVisible?: number }
export interface LabelGroupProps { labels: { label: string; key: string }[]; maxVisible?: number; icon?: ReactElement; className?: string }
export interface BadgeGroupProps { badges: { label: string; key: string }[]; maxVisible?: number; variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'information' | 'warning' | 'active' | 'whiteBg'; remainingCountVariant?: 'default' | 'secondary'; icon?: ReactElement }

export function CompanyCard(props: CompanyCardProps): any;
export namespace CompanyCard {
  function Skeleton(props: HTMLAttributes<HTMLDivElement>): any;
  function ListSkeleton(props: HTMLAttributes<HTMLDivElement>): any;
}
/** The source's text-group / label-group / badge-group helpers, exported for cards built outside this file. */
export function TextGroup(props: TextGroupProps): any;
export function LabelGroup(props: LabelGroupProps): any;
export function BadgeGroup(props: BadgeGroupProps): any;
