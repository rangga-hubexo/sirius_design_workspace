import type { ReactNode, MouseEvent } from 'react';

export interface SelectButtonProps {
  isSelected: boolean;
  size?: 'default' | 'icon';
  icon?: ReactNode;
  onSelect?: () => void;
  onUnselect?: () => void;
  onClick?: (e: MouseEvent) => void;
  children?: ReactNode;
}

export function SelectButton(props: SelectButtonProps): any;
