import type { ReactNode, HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  py?: 'default' | 'sm';
  children?: ReactNode;
}

/** Compound: Card.Header (pass withAction when pairing with Card.Action), .Title, .Description, .Action, .Content, .Footer. Header/Content/Footer take px="sm". */
export function Card(props: CardProps): any;
