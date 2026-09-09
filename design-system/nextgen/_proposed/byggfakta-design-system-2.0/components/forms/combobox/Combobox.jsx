import * as React from 'react';
import { Popover } from '../../overlays/popover/Popover.jsx';
import { Command } from '../../overlays/command/Command.jsx';
import { Button } from '../../core/button/Button.jsx';

function ChevronsUpDown() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 15 5 5 5-5"></path><path d="m7 9 5-5 5 5"></path></svg>; }
function CheckIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>; }

function Combobox({ options, value, onValueChange, placeholder = 'Select...', searchPlaceholder = 'Search...', emptyText = 'No results found.', className, style, ...props }) {
  const [open, setOpen] = React.useState(false);
  const selected = options.find((o) => o.value === value);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button variant="secondary" className={className} style={{ width: '100%', justifyContent: 'space-between', fontWeight: 'var(--font-weight-normal)', color: selected ? 'var(--foreground)' : 'var(--muted-foreground)', ...style }} {...props}>
          {selected ? selected.label : placeholder}
          <ChevronsUpDown />
        </Button>
      </Popover.Trigger>
      <Popover.Content align="start" style={{ padding: 0 }}>
        <Command>
          <Command.Input placeholder={searchPlaceholder} />
          <Command.List>
            <Command.Empty>{emptyText}</Command.Empty>
            {options.map((o) => (
              <Command.Item key={o.value} value={o.label} onSelect={() => { onValueChange && onValueChange(o.value === value ? '' : o.value); setOpen(false); }}>
                <span style={{ width: 16, display: 'inline-flex' }}>{o.value === value && <CheckIcon />}</span>
                {o.label}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </Popover.Content>
    </Popover>
  );
}

export { Combobox };
