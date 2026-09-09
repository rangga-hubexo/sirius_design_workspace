import type { ReactNode, HTMLAttributes } from 'react';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  size?: '2xl' | 'xl' | 'large' | 'medium' | 'regular' | 'small' | 'xs';
  borderRadius?: 'full' | 'large' | 'medium' | 'small' | 'squared';
  background?: 'placeholder' | 'muted' | 'info';
  border?: 'outline';
  children?: ReactNode;
}

/** Compound: Avatar.Image (auto-hides on load error), Avatar.Fallback (shows unless the image has loaded), Avatar.Group (overlapping stack). */
export function Avatar(props: AvatarProps): any;
