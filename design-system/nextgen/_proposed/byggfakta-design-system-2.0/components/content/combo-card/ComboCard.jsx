import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Card } from '../../layout/card/Card.jsx';
import { Popover } from '../../overlays/popover/Popover.jsx';
import { Input } from '../../forms/input/Input.jsx';
import { Body } from '../text/Body.jsx';
import { IconCheck, IconChevronDown, IconSearch } from '../../shared/icons.js';
import { STRINGS } from '../../shared/card-data.js';

/* frontend/src/components/cards/combo-card/combo-card.tsx, 1:1. A muted shell
   whose top row is a combobox trigger — value or placeholder, chevron — and
   whose lower part is a Card with only a top border, holding the content the
   selection drives (a chart, a table). The option list is a Popover the width
   of the trigger with a filter Input and a keyboard-navigable listbox. */
injectCSS('hbx-combo-card-css', `
.hbx-combo-card{display:flex;height:100%;flex-direction:column;border-radius:var(--radius-xl);border:1px solid var(--border);background:var(--muted);box-sizing:border-box;color:var(--foreground);font-family:var(--font-sans);transition:background-color var(--duration-color) var(--ease-out)}
.hbx-combo-card:has(button:hover){background:var(--background)}
.hbx-combo-card .hbx-popover{display:block}
.hbx-combo-card-trigger{display:flex;width:100%;align-items:center;justify-content:space-between;border-radius:var(--radius-xl);padding:16px 24px 12px;background:none;border:0;cursor:pointer;font:inherit;color:inherit;text-align:left;outline:none;box-sizing:border-box}
.hbx-combo-card-trigger:focus-visible{box-shadow:var(--focus-ring)}
.hbx-combo-card-chevron{transition:transform var(--duration-enter) var(--ease-out)}
.hbx-combo-card-trigger[aria-expanded=true] .hbx-combo-card-chevron{transform:rotate(180deg)}
.hbx-combo-card .hbx-popover-content{left:0;right:auto;top:100%;width:100%;min-width:100%;padding:0;border-radius:var(--radius-xl);transform-origin:top center}
.hbx-combo-card-search{display:flex;align-items:center;gap:8px;border-radius:var(--radius-xl) var(--radius-xl) 0 0;border-bottom:1px solid var(--border);padding:0 12px;color:var(--muted-foreground)}
.hbx-combo-card-search .hbx-input{border-color:transparent;background:transparent;padding:0;box-shadow:none}
.hbx-combo-card-search .hbx-input:focus{border-color:transparent;box-shadow:none}
.hbx-combo-card-list{max-height:288px;overflow:auto;border-radius:var(--radius-xl);padding:4px;margin:0;list-style:none}
.hbx-combo-card-option{display:flex;cursor:pointer;align-items:center;justify-content:space-between;gap:8px;border-radius:var(--radius-md);padding:6px 8px;outline:none}
.hbx-combo-card-option:hover,.hbx-combo-card-option:focus-visible{background:var(--muted)}
.hbx-combo-card-list:has(li:focus-visible) .hbx-combo-card-option:not(:focus-visible):hover{background:transparent}
.hbx-combo-card-option[aria-selected=true]{color:var(--accent-foreground)}
.hbx-combo-card-empty{padding:6px 8px;color:var(--muted-foreground)}
.hbx-combo-card-body{flex:1;border-left:0;border-right:0;border-bottom:0}
`);

let comboSeq = 0;

function ComboCard({ options = [], defaultValue, onSelect, noItemsFoundText, title, description, placeholder, icon, className, style, children }) {
  const id = React.useMemo(() => `hbx-combo-${++comboSeq}`, []);
  const inputId = `${id}-filter`;
  const listboxId = `${id}-listbox`;
  const [isOpen, setIsOpen] = React.useState(false);
  const [value, setValue] = React.useState(defaultValue === null ? undefined : defaultValue);
  const [search, setSearch] = React.useState('');
  const inputRef = React.useRef(null);
  const listRef = React.useRef(null);
  const filtered = React.useMemo(() => options.filter((o) => o.toLowerCase().includes(search.toLowerCase())), [options, search]);

  const optionEls = () => (listRef.current ? listRef.current.querySelectorAll('li[role="option"]') : null);
  const select = (option) => { setIsOpen(false); setValue(option); onSelect && onSelect(option); };
  const onOptionKey = (e, index) => {
    const items = optionEls();
    if (!items) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); items[index + 1] && items[index + 1].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (index === 0) inputRef.current && inputRef.current.focus(); else items[index - 1] && items[index - 1].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (filtered[index]) select(filtered[index]); }
  };

  return (
    <div className={cx('hbx-combo-card', className)} style={style}>
      <Popover open={isOpen} onOpenChange={(open) => { setIsOpen(open); if (!open) setSearch(''); }}>
        <Popover.Trigger asChild>
          <button type="button" role="combobox" aria-expanded={isOpen} aria-controls={listboxId} className="hbx-combo-card-trigger">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{icon}<Body as="span">{value === undefined ? placeholder : value}</Body></div>
            <IconChevronDown size={16} className="hbx-combo-card-chevron" />
          </button>
        </Popover.Trigger>
        <Popover.Content align="start">
          <div className="hbx-combo-card-search">
            <IconSearch size={16} />
            <Input ref={inputRef} id={inputId} type="text" autoComplete="off" value={search} placeholder={placeholder} aria-label={placeholder} aria-controls={listboxId}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'ArrowDown' && filtered.length > 0) { e.preventDefault(); const items = optionEls(); items && items[0] && items[0].focus(); } }} />
          </div>
          <ul id={listboxId} role="listbox" ref={listRef} className="hbx-combo-card-list">
            {filtered.length === 0
              ? <li className="hbx-combo-card-empty"><Body as="span" size="sm" color="muted">{noItemsFoundText || STRINGS.noItemsFound}</Body></li>
              : filtered.map((option, index) => (
                <li key={option} role="option" aria-selected={option === value} tabIndex={0} className="hbx-combo-card-option" onClick={() => select(option)} onKeyDown={(e) => onOptionKey(e, index)}>
                  <Body as="span" text={option} style={{ color: 'inherit' }} />
                  {option === value ? <IconCheck size={16} /> : null}
                </li>
              ))}
          </ul>
        </Popover.Content>
      </Popover>
      <Card className="hbx-combo-card-body">
        {title || description ? (
          <Card.Header>
            {title ? <Card.Title><Body text={title} /></Card.Title> : null}
            {description ? <Card.Description><Body text={description} /></Card.Description> : null}
          </Card.Header>
        ) : null}
        <Card.Content style={{ display: 'flex', flex: 1, flexDirection: 'column' }}>{children}</Card.Content>
      </Card>
    </div>
  );
}

export { ComboCard };
