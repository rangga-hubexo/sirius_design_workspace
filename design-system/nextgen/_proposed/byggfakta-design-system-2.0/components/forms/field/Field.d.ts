import type { ReactNode } from 'react';

export interface FieldProps {
  orientation?: 'vertical' | 'horizontal' | 'responsive';
  invalid?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Compound: Field.Set (fieldset), .Legend, .Group, .Content, .Label, .Title, .Description, .Error, .Separator. */
export function Field(props: FieldProps): any;
