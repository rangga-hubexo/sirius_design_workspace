import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Card } from '../../layout/card/Card.jsx';
import { Separator } from '../../layout/separator/Separator.jsx';
import { Avatar } from '../avatar/Avatar.jsx';
import { SelectButton } from '../../forms/select-button/SelectButton.jsx';
import { Body } from '../text/Body.jsx';
import { Heading } from '../text/Heading.jsx';
import { Skeleton } from '../../feedback/skeleton/Skeleton.jsx';
import { ContactSection } from '../contact-section/ContactSection.jsx';
import { IconCalendar, IconMapPin, IconBookmark, projectCategoryIcon } from '../../shared/icons.js';
import { STRINGS, projectCardFields } from '../../shared/card-data.js';

/* frontend/src/components/cards/project-card/*, 1:1. Three variants behind
   `variant` as index.tsx switches them; the 40px category tile is
   ProjectCategoryAvatar with the building-use icon map; the save control is
   SaveToFolderDropdown's icon trigger — a SelectButton with a Bookmark. The
   folder dropdown it opens is app logic, so here it fires `onSave`.

   Hover: the card fills --card-hover and drops its border while the category
   tile goes white; hovering the save button hands the hover back (card
   reverts, tile back to --muted, button takes --card-hover). */
injectCSS('hbx-project-card-css', `
.hbx-project-card-link{display:block;height:100%;text-decoration:none;color:inherit}
.hbx-pc{transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)}
.hbx-pc:hover{border-color:transparent;background:var(--card-hover)}
.hbx-pc:hover [data-slot=avatar]{background:var(--background)}
.hbx-pc:hover:has(button:hover){border-color:var(--border);background:var(--card)}
.hbx-pc:hover:has(button:hover) [data-slot=avatar]{background:var(--muted)}
.hbx-pc--btn .hbx-btn:hover:not(:disabled){background:var(--card-hover)}
.hbx-pc-list{display:grid;grid-template-columns:auto 1fr auto;align-items:center;column-gap:24px;row-gap:12px}
.hbx-pc-list-lg{display:none}
@media (min-width:1024px){.hbx-pc-list{grid-template-columns:auto 3fr 1fr 1.5fr auto}.hbx-pc-list-lg{display:flex}}
`);

const muted = { color: 'var(--muted-foreground)' };

function ProjectCategoryAvatar({ categoryGroupCode }) {
  return (
    <Avatar data-category-avatar="" background="muted" borderRadius="small" size="medium" style={{ alignItems: 'center', justifyContent: 'center' }}>
      {projectCategoryIcon({ categoryGroupCode, size: 20 })}
    </Avatar>
  );
}

function ProjectCardDetail({ icon, text, className, style }) {
  return <div className={className} style={{ display: 'flex', alignItems: 'center', gap: 8, ...style }}>{icon}<Body size="sm" lines={1} text={text} /></div>;
}

function SaveToFolderButton({ project, onSave, className, style }) {
  const saved = !!project.isSaved;
  return (
    <div className={className} style={{ display: 'inline-flex', ...style }} onClick={(e) => e.stopPropagation()}>
      <SelectButton isSelected={saved} size="icon" icon={<IconBookmark size={16} />} aria-label={saved ? STRINGS.unsave : STRINGS.save} data-testid="save-opportunity-button" onClick={(e) => { e.preventDefault(); onSave && onSave(project, e); }} />
    </div>
  );
}

function ProjectCard({ variant = 'default', project, contacts = [], companyName, href, onSave, onShowAll, className, style, ...props }) {
  const { dateRange, location, categoryGroupCode } = projectCardFields(project);
  const link = href || `/projects/${project.id}`;
  const wrap = (card) => <a className="hbx-project-card-link" href={link}>{card}</a>;

  if (variant === 'list') {
    return wrap(
      <Card data-testid="project-card-list" className={cx('hbx-pc hbx-pc--btn', className)} style={style} {...props}>
        <Card.Content className="hbx-pc-list">
          <ProjectCategoryAvatar categoryGroupCode={categoryGroupCode} />
          <div style={{ display: 'flex', minWidth: 0, flexDirection: 'column' }}><Heading as="h4" lines={1} text={project.name} /></div>
          <ProjectCardDetail className="hbx-pc-list-lg" style={{ gap: 6 }} icon={<IconCalendar size={15} style={muted} />} text={dateRange} />
          <ProjectCardDetail className="hbx-pc-list-lg" style={{ gap: 6 }} icon={<IconMapPin size={15} style={muted} />} text={location} />
          <SaveToFolderButton project={project} onSave={onSave} style={{ justifySelf: 'end' }} />
        </Card.Content>
      </Card>
    );
  }

  const isContact = variant === 'contact';
  return wrap(
    <Card data-testid="project-card" className={cx('hbx-pc', !isContact && 'hbx-pc--btn', className)} style={{ height: '100%', ...style }} {...props}>
      <Card.Content style={{ display: 'flex', flex: 1, height: isContact ? '100%' : undefined, flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <ProjectCategoryAvatar categoryGroupCode={categoryGroupCode} />
          <SaveToFolderButton project={project} onSave={onSave} />
        </div>
        <Heading as="h4" lines={2} text={project.name} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, ...(isContact ? { flex: 1 } : { marginTop: 'auto' }) }}>
          <ProjectCardDetail icon={<IconCalendar size={12} style={muted} />} text={dateRange} />
          <ProjectCardDetail icon={<IconMapPin size={12} style={muted} />} text={location} />
        </div>
        {isContact ? <Separator /> : null}
        {isContact ? <ContactSection people={contacts} onShowAll={(e, people) => onShowAll && onShowAll(e, people, companyName)} /> : null}
      </Card.Content>
    </Card>
  );
}

/* skeletons/project-card-skeleton.tsx */
function ProjectCardSkeleton({ className, style, ...props }) {
  return (
    <Card className={className} style={{ height: '100%', ...style }} {...props}>
      <Card.Content style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)' }} />
          <Skeleton style={{ width: 32, height: 32 }} />
        </div>
        <Skeleton style={{ height: 20, width: '75%' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Skeleton style={{ width: 12, height: 12 }} /><Skeleton style={{ height: 14, width: 96 }} /></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Skeleton style={{ width: 12, height: 12 }} /><Skeleton style={{ height: 14, width: 128 }} /></div>
        </div>
      </Card.Content>
    </Card>
  );
}

/* skeletons/project-card-list-skeleton.tsx */
function ProjectCardListSkeleton({ className, style, ...props }) {
  return (
    <Card className={className} style={style} {...props}>
      <Card.Content className="hbx-pc-list">
        <Skeleton style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)' }} />
        <Skeleton style={{ height: 20, width: '60%' }} />
        <div className="hbx-pc-list-lg" style={{ alignItems: 'center', gap: 6 }}><Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} /><Skeleton style={{ height: 16, width: 96 }} /></div>
        <div className="hbx-pc-list-lg" style={{ alignItems: 'center', gap: 6 }}><Skeleton style={{ width: 16, height: 16, borderRadius: 4 }} /><Skeleton style={{ height: 16, width: 112 }} /></div>
        <Skeleton style={{ width: 32, height: 32, flexShrink: 0, justifySelf: 'end' }} />
      </Card.Content>
    </Card>
  );
}

ProjectCard.Skeleton = ProjectCardSkeleton;
ProjectCard.ListSkeleton = ProjectCardListSkeleton;

export { ProjectCard };
