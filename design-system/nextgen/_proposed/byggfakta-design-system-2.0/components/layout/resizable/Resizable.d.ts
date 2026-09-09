import type { ReactNode } from 'react';

export interface ResizableProps {
  direction?: 'horizontal' | 'vertical';
  children?: ReactNode;
  className?: string;
}

export interface ResizablePanelProps {
  id?: string;
  defaultSize?: number;
  children?: ReactNode;
}

export interface ResizableHandleProps {
  withHandle?: boolean;
  /** id of the ResizablePanel immediately before this handle. */
  beforeId: string;
  /** id of the ResizablePanel immediately after this handle. */
  afterId: string;
}

/** Compound: Resizable.Panel (defaultSize as a % of the group), .Handle (needs explicit beforeId/afterId matching each Panel's id — required since sizes live in a ref map, not React state per panel). */
export function Resizable(props: ResizableProps): any;
