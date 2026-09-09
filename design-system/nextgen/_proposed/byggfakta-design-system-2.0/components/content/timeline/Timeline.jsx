import * as React from 'react';

const RAIL_COLOR = { default: 'var(--chart-green-1)', secondary: 'var(--chart-green-1)', information: 'var(--chart-blue-3)', destructive: 'var(--destructive)', refused: 'var(--destructive)', disabled: 'var(--disabled)' };

const TimelineCtx = React.createContext({ activeIndex: -1, variant: 'default' });
const TimelineItemCtx = React.createContext({ index: 0, last: false });

function Timeline({ items, variant = 'default', className, style, children, ...props }) {
  const activeIndex = items ? items.findIndex((it) => it.active) : -1;
  return (
    <TimelineCtx.Provider value={{ activeIndex, variant }}>
      <ol className={className} style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: 0, padding: 0, listStyle: 'none', ...style }} {...props}>
        {items ? items.map((item, index) => (
          <TimelineItem key={item.id} index={index} variant={item.variant} last={index === items.length - 1}>
            <TimelineRail />
            <TimelineContent>
              {item.title && <TimelineTitle>{item.title}</TimelineTitle>}
              {item.description && <TimelineDescription>{item.description}</TimelineDescription>}
            </TimelineContent>
          </TimelineItem>
        )) : children}
      </ol>
    </TimelineCtx.Provider>
  );
}

function TimelineItem({ index = 0, variant, last = false, className, style, children, ...props }) {
  return (
    <TimelineItemCtx.Provider value={{ index, variant, last }}>
      <li className={className} style={{ display: 'flex', gap: 12, ...style }} {...props}>{children}</li>
    </TimelineItemCtx.Provider>
  );
}

function TimelineRail({ className, style, children, ...props }) {
  const { activeIndex, variant } = React.useContext(TimelineCtx);
  const { index, variant: itemVariant, last } = React.useContext(TimelineItemCtx);
  const isActive = index <= activeIndex;
  const railVariant = itemVariant || variant;
  const color = isActive ? (RAIL_COLOR[railVariant] || RAIL_COLOR.default) : RAIL_COLOR.disabled;
  const connectorColor = index < activeIndex ? (RAIL_COLOR[railVariant] || RAIL_COLOR.default) : RAIL_COLOR.disabled;
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4, ...style }} {...props}>
      <div style={{ position: 'relative', width: 12, height: 12, flexShrink: 0, borderRadius: 9999, background: color, boxShadow: '0 0 0 2px var(--background)' }}>{children}</div>
      {!last && <div style={{ width: 2, flex: 1, minHeight: 28, background: connectorColor }}></div>}
    </div>
  );
}

function TimelineContent({ className, style, children, ...props }) { return <div className={className} style={{ display: 'flex', flexDirection: 'column', paddingBottom: 16, ...style }} {...props}>{children}</div>; }

function TimelineTitle({ className, style, children, ...props }) {
  const { activeIndex } = React.useContext(TimelineCtx);
  const { index } = React.useContext(TimelineItemCtx);
  return <div className={className} style={{ fontSize: 14, lineHeight: '20px', fontFamily: 'var(--font-sans)', fontWeight: index === activeIndex ? 'var(--font-weight-medium)' : 'var(--font-weight-normal)', color: index > activeIndex ? 'var(--muted-foreground)' : 'var(--foreground)', ...style }} {...props}>{children}</div>;
}

function TimelineDescription({ className, style, children, ...props }) { return <div className={className} style={{ fontSize: 12, lineHeight: '16px', fontFamily: 'var(--font-sans)', color: 'var(--muted-foreground)', ...style }} {...props}>{children}</div>; }

Timeline.Item = TimelineItem;
Timeline.Rail = TimelineRail;
Timeline.Content = TimelineContent;
Timeline.Title = TimelineTitle;
Timeline.Description = TimelineDescription;

export { Timeline };
