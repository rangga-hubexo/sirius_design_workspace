import type { MouseEvent, HTMLAttributes } from 'react';
import type { ContactPerson } from '../contact-section/ContactSection';

export interface Project {
  id: string;
  name: string;
  isSaved?: boolean | null;
  /** ISO dates; both needed for the "2026 - 2028" range, otherwise "Not set". */
  constructionStart?: string | null;
  constructionEnd?: string | null;
  countryCode?: string | null;
  city?: string | null;
  /** First entry's parent code picks the category icon (BUG-RES, BUG-EDU, …); unknown → shovel. */
  buildingUses?: { parent?: { code: string } | null }[];
}

export interface ProjectCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** 'default': vertical grid item. 'list': one row (dates and location from 1024px). 'contact': default plus separator and ContactSection. */
  variant?: 'default' | 'list' | 'contact';
  project: Project;
  /** Contact variant only. */
  contacts?: ContactPerson[];
  /** Contact variant: passed through to onShowAll for the contacts dialog title. */
  companyName?: string;
  /** Link target for the whole card. Defaults to /projects/{id}. */
  href?: string;
  /** Fires from the bookmark. The source opens the save-to-folder dropdown here. */
  onSave?: (project: Project, e: MouseEvent) => void;
  onShowAll?: (e: MouseEvent, displayable: ContactPerson[], companyName?: string) => void;
}

export function ProjectCard(props: ProjectCardProps): any;
export namespace ProjectCard {
  function Skeleton(props: HTMLAttributes<HTMLDivElement>): any;
  function ListSkeleton(props: HTMLAttributes<HTMLDivElement>): any;
}
