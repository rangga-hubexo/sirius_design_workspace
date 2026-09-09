import type { ReactNode } from 'react';

export interface SidebarProviderProps {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** localStorage key the expanded/collapsed choice is remembered under. */
  persistKey?: string;
  children?: ReactNode;
}

export interface SidebarProps {
  side?: 'left' | 'right';
  /** floating = inset card (default), flush = edge-to-edge, inset = fills its parent. */
  variant?: 'floating' | 'flush' | 'inset';
  /** icon = 80px rail (default), offcanvas = 0, none = never collapses. */
  collapsible?: 'icon' | 'offcanvas' | 'none';
  children?: ReactNode;
}

export interface SidebarTriggerProps {
  /** mobile = only under 768px (default), always = also on desktop. */
  showOn?: 'mobile' | 'always';
  children?: ReactNode;
}

export interface SidebarLogoProps {
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  /** Crop width in the collapsed rail — the mark, not the wordmark. */
  collapsedWidth?: number | string;
  /** Wraps the mark in an <a> — the logo-goes-home link. */
  href?: string;
  onClick?: (e: MouseEvent) => void;
  children?: ReactNode;
}

export interface SidebarMenuButtonProps {
  /** Renders an <a> instead of a <button>. */
  href?: string;
  isActive?: boolean;
  size?: 'default' | 'sm' | 'lg';
  /** Icon node (JSX callers). */
  icon?: ReactNode;
  /** Lucide icon name (template/DC callers). */
  iconName?: string;
  /** Label as a prop instead of children. */
  label?: string;
  /** Native title. Ignored when the collapsed-rail tooltip is showing. */
  title?: string;
  children?: ReactNode;
}

export interface SidebarAccountProps {
  name?: string;
  meta?: string;
  initials?: string;
  avatarSrc?: string;
  /** Unread count badge on the avatar. */
  count?: number | string;
  children?: ReactNode;
}

/**
 * The app shell nav rail. Floating inset card, 256px -> 80px icon rail on desktop
 * (Cmd/Ctrl+B), overlay drawer with backdrop and hamburger Trigger under 768px.
 * Collapsed, each MenuButton shows its label as a left-aligned Tooltip on the open side.
 *
 * Compound: Sidebar.Provider (state, shortcut, persistKey), Sidebar (the panel + mobile backdrop),
 * .Trigger, .Logo, .Inset, .Header, .Content, .Footer, .Separator, .Group/.GroupLabel/.GroupContent,
 * .Menu/.MenuItem/.MenuButton/.MenuBadge, .Account.
 */
export function Sidebar(props: SidebarProps): any;
