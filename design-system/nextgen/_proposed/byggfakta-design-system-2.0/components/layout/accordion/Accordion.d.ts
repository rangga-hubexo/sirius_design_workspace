import type { ReactNode } from 'react';

export interface AccordionProps {
  type?: 'single' | 'multiple';
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: any) => void;
  children?: ReactNode;
  className?: string;
}

/** Compound: Accordion.Item(value, disabled), .Trigger, .Content. Height animates via a CSS grid-rows transition. */
export function Accordion(props: AccordionProps): any;
