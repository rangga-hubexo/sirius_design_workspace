import * as React from 'react';
import { injectCSS, cx } from '../../shared/style-utils.js';
import { Card } from '../../layout/card/Card.jsx';
import { Body } from '../text/Body.jsx';

/* frontend/src/components/cards/statistic-card/*, 1:1. A Card with a
   transparent border and 16px padding, composed from Header (title + icon),
   BodyContent (bottom-aligned slot) and Body (60px figure + muted note).

   The source lifts the card — border and white fill — when a wrapping link
   with the `group/group-linked` class is hovered; here that parent carries
   `data-group-linked`. */
injectCSS('hbx-statistic-card-css', `
.hbx-statistic-card{display:flex;height:100%;flex-direction:column;border-color:transparent;transition:background-color var(--duration-color) var(--ease-out),border-color var(--duration-color) var(--ease-out)}
.hbx-statistic-card--accent{background:var(--accent)}
[data-group-linked]:hover .hbx-statistic-card{border-color:var(--border);background:var(--background)}
`);

function StatisticCardRoot({ background = 'card', className, style, children, ...props }) {
  return (
    <Card py="sm" data-slot="statistic-card" className={cx('hbx-statistic-card', background === 'accent' && 'hbx-statistic-card--accent', className)} style={style} {...props}>
      <Card.Content px="sm" style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: 8 }}>{children}</Card.Content>
    </Card>
  );
}

function StatisticCardHeader({ title, icon }) {
  const content = typeof title === 'string' ? <Body lines={2}>{title}</Body> : title;
  return <div style={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' }}>{content}{icon}</div>;
}

function StatisticCardBody({ value, description, dataTestId }) {
  return (
    <div style={{ display: 'flex', flex: 1, flexDirection: 'column', justifyContent: 'space-between', paddingTop: 16 }}>
      <Body data-testid={dataTestId} size="6xl">{value}</Body>
      {description ? <Body color="muted">{description}</Body> : null}
    </div>
  );
}

function StatisticCardBodyContent({ children }) {
  return <div style={{ display: 'flex', width: '100%', flex: 1, flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end' }}>{children}</div>;
}

const StatisticCard = Object.assign(StatisticCardRoot, { Header: StatisticCardHeader, Body: StatisticCardBody, BodyContent: StatisticCardBodyContent });

export { StatisticCard };
