import * as React from 'react';

/* Every export here is lowercase or Icon-prefixed on purpose: capitalised
   exports from any file land on the design-system namespace and would collide
   with components (Calendar, Search, Check).

   Lucide glyphs used by the card family, inlined so a card never depends on
   `lucide.createIcons()` swapping DOM nodes under React. Path data is Lucide's;
   no other icon set is used anywhere in the system. */
const REGISTRY = {};
const glyph = (name, paths) => {
  function Icon({ size = 24, className, style, ...props }) {
    return React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', 'data-icon': name, className, style: { flexShrink: 0, ...style }, ...props }, ...paths.map((d, i) => typeof d === 'string' ? React.createElement('path', { key: i, d }) : React.createElement(d.tag, { key: i, ...d })));
  }
  Icon.displayName = name;
  REGISTRY[name] = Icon;
  return Icon;
};
const circle = (cx, cy, r) => ({ tag: 'circle', cx, cy, r });
const rect = (x, y, width, height, rx) => ({ tag: 'rect', x, y, width, height, rx });

export const IconMapPin = glyph('map-pin', ['M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0', circle(12, 10, 3)]);
export const IconWallet = glyph('wallet', ['M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1', 'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4']);
export const IconUsers = glyph('users', ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', circle(9, 7, 4), 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75']);
export const IconCalendar = glyph('calendar', ['M8 2v4', 'M16 2v4', rect(3, 4, 18, 18, 2), 'M3 10h18']);
export const IconPlus = glyph('plus', ['M5 12h14', 'M12 5v14']);
export const IconCheck = glyph('check', ['M20 6 9 17l-5-5']);
export const IconBookmark = glyph('bookmark', ['m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z']);
export const IconX = glyph('x', ['M18 6 6 18', 'm6 6 12 12']);
export const IconUserRound = glyph('user-round', [circle(12, 8, 5), 'M20 21a8 8 0 0 0-16 0']);
export const IconChevronDown = glyph('chevron-down', ['m6 9 6 6 6-6']);
export const IconSearch = glyph('search', [circle(11, 11, 8), 'm21 21-4.3-4.3']);
export const IconMoveRight = glyph('move-right', ['M18 8L22 12L18 16', 'M2 12H22']);
export const IconEye = glyph('eye', ['M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0', circle(12, 12, 3)]);
export const IconDollarSign = glyph('dollar-sign', ['M12 2v20', 'M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6']);
export const IconTrendingUp = glyph('trending-up', ['M16 7h6v6', 'm22 7-8.5 8.5-5-5L2 17']);
export const IconArrowUpDown = glyph('arrow-up-down', ['m21 16-4 4-4-4', 'M17 20V4', 'm3 8 4-4 4 4', 'M7 4v16']);
export const IconArrowUp = glyph('arrow-up', ['m5 12 7-7 7 7', 'M12 19V5']);
export const IconArrowDown = glyph('arrow-down', ['M12 5v14', 'm19 12-7 7-7-7']);
export const IconBuilding2 = glyph('building-2', ['M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z', 'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2', 'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2', 'M10 6h4', 'M10 10h4', 'M10 14h4', 'M10 18h4']);

/* Project category icons — the frontend's CATEGORY_ICON_MAP, keyed by
   building-use group code. Unknown or missing code falls back to Shovel. */
const Sprout = glyph('sprout', ['M7 20h10', 'M10 20c5.5-2.5.8-6.4 3-10', 'M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z', 'M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z']);
const CableCar = glyph('cable-car', ['M10 3h.01', 'M14 2h.01', 'm2 9 20-5', 'M12 12V6.5', rect(4, 12, 16, 10, 3), 'M9 12v5', 'M15 12v5', 'M4 17h16']);
const BriefcaseBusiness = glyph('briefcase-business', ['M12 12h.01', 'M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2', 'M22 13a18.15 18.15 0 0 1-20 0', rect(2, 6, 20, 14, 2)]);
const GraduationCap = glyph('graduation-cap', ['M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z', 'M22 10v6', 'M6 12.5V16a6 3 0 0 0 12 0v-3.5']);
const PlugZap = glyph('plug-zap', ['M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z', 'm2 22 3-3', 'M7.5 13.5 10 11', 'M10.5 16.5 13 14', 'm18 3-4 4h6l-4 4']);
const Hospital = glyph('hospital', ['M12 6v4', 'M14 14h-4', 'M14 18h-4', 'M14 8h-4', 'M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2', 'M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18']);
const Factory = glyph('factory', ['M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z', 'M17 18h1', 'M12 18h1', 'M7 18h1']);
const TrainTrack = glyph('train-track', ['M2 17 17 2', 'm2 14 8 8', 'm5 11 8 8', 'm8 8 8 8', 'm11 5 8 8', 'm14 2 8 8', 'M7 22 22 7']);
const ArrowRightLeft = glyph('arrow-right-left', ['m16 3 4 4-4 4', 'M20 7H4', 'm8 21-4-4 4-4', 'M4 17h16']);
const Hotel = glyph('hotel', ['M10 22v-6.57', 'M12 11h.01', 'M12 7h.01', 'M14 15.43V22', 'M15 16a5 5 0 0 0-6 0', 'M16 11h.01', 'M16 7h.01', 'M8 11h.01', 'M8 7h.01', rect(4, 2, 16, 20, 2)]);
const Store = glyph('store', ['m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7', 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8', 'M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4', 'M2 7h20', 'M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7']);
const FerrisWheel = glyph('ferris-wheel', [circle(12, 12, 2), 'M12 2v4', 'm6.8 15-3.5 2', 'm20.7 7-3.5 2', 'M6.8 9 3.3 7', 'm20.7 17-3.5-2', 'm9 22 3-8 3 8', 'M8 22h8', 'M18 18.7a9 9 0 1 0-12 0']);
const Shovel = glyph('shovel', ['M2 22v-5l5-5 5 5-5 5z', 'M9.5 14.5 16 8', 'm17 2 5 5-.5.5a3.53 3.53 0 0 1-5 0s0 0 0 0a3.53 3.53 0 0 1 0-5L17 2']);

const CATEGORY_ICON_MAP = {
  'BUG-AGR': Sprout, 'BUG-CCA': CableCar, 'BUG-COM': BriefcaseBusiness, 'BUG-EDU': GraduationCap,
  'BUG-ENU': PlugZap, 'BUG-HLT': Hospital, 'BUG-IND': Factory, 'BUG-INF': TrainTrack,
  'BUG-OTH': ArrowRightLeft, 'BUG-RES': Hotel, 'BUG-RET': Store, 'BUG-SPL': FerrisWheel,
};

export function projectCategoryIcon({ categoryGroupCode, size = 24, ...props }) {
  const Icon = CATEGORY_ICON_MAP[String(categoryGroupCode || '').toUpperCase()] || Shovel;
  return React.createElement(Icon, { size, ...props });
}

/* Lucide by name, for props that take an icon-name string (Table.EntityCell
   `icon`). A `BUG-*` code goes through the category map; a kebab-case name
   resolves against the glyphs inlined above, then against a page-loaded
   `window.lucide` build; anything unknown falls back to Shovel, the same
   default as an unknown project category. */
export function lucideGlyph(name, props = {}) {
  const key = String(name || '').trim().toLowerCase();
  if (!key) return null;
  if (/^bug-/.test(key)) return projectCategoryIcon({ categoryGroupCode: key, ...props });
  const Inline = REGISTRY[key];
  if (Inline) return React.createElement(Inline, props);
  const icons = typeof window !== 'undefined' && window.lucide && window.lucide.icons;
  const node = icons && icons[key.split('-').map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join('')];
  if (Array.isArray(node)) {
    const children = Array.isArray(node[0]) ? node : (node[2] || []);
    const { size = 24, style, ...rest } = props;
    return React.createElement('svg', { xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', 'data-icon': key, style: { flexShrink: 0, ...style }, ...rest }, ...children.map((c, i) => React.createElement(c[0], { key: i, ...c[1] })));
  }
  return React.createElement(Shovel, props);
}
