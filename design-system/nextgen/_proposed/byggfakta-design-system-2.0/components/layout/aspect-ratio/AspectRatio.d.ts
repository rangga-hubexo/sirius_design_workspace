import type { ReactNode } from 'react';

export interface AspectRatioProps {
  ratio?: number;
  children?: ReactNode;
  className?: string;
}

/** Constrains its content to a width:height ratio (e.g. 16/9) regardless of the child's natural size — the classic padding-bottom trick, absolutely-positioned content fills it. */
export function AspectRatio(props: AspectRatioProps): any;
