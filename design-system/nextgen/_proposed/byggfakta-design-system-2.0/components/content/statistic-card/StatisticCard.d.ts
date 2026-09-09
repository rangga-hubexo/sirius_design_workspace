import type { ReactNode, HTMLAttributes } from 'react';

export interface StatisticCardProps extends HTMLAttributes<HTMLDivElement> {
  /** 'card' is the source default (white, transparent border); 'accent' is its `bg-accent` usage on tinted dashboards. */
  background?: 'card' | 'accent';
  children?: ReactNode;
}
export interface StatisticCardHeaderProps {
  /** A string renders as Body clamped to two lines; pass a node to control it. */
  title: ReactNode;
  /** 16px Lucide glyph, right-aligned. */
  icon?: ReactNode;
}
export interface StatisticCardBodyProps {
  /** The 60px figure. */
  value: string | number;
  /** Muted note under the figure, e.g. "+10% from last month". */
  description?: string;
  dataTestId?: string;
}
export interface StatisticCardBodyContentProps { children?: ReactNode }

export function StatisticCard(props: StatisticCardProps): any;
export namespace StatisticCard {
  function Header(props: StatisticCardHeaderProps): any;
  function Body(props: StatisticCardBodyProps): any;
  function BodyContent(props: StatisticCardBodyContentProps): any;
}
