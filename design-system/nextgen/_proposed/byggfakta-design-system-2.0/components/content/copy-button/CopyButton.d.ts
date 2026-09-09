import type { MouseEvent } from 'react';

export interface CopyButtonProps {
  value: string;
  iconSize?: number;
  tooltipLabel?: string;
  successMessage?: string;
  onClick?: (e: MouseEvent) => void;
  className?: string;
}

export function CopyButton(props: CopyButtonProps): any;
