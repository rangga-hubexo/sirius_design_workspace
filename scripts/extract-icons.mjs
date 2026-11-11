/**
 * Extracts the full TNLM icon set into design-system/_shared/icons/ as one SVG per icon,
 * and rewrites _shared/assets.json. It does NOT touch any DS: which of these icons a DS carries
 * (design-system/<ds>/assets/icons/ + ds.json -> icons[]) is decided by build-ds-icons.mjs from
 * what each front-end app actually uses — run `npm run build:icons` after this script.
 *
 * Usage:  ICON_SOURCE="/path/to/untitled-project.icomoon.json" node scripts/extract-icons.mjs
 *         (falls back to the default path below, and says so if it is missing)
 *
 * WHY A SCRIPT AND NOT A ONE-OFF: the icons are a COPY of an upstream design source, so they
 * can go stale silently — the same failure shape as a second token build. Re-running this is
 * the refresh path, and the provenance block it writes into assets.json is how staleness gets
 * noticed.
 *
 * SOURCE OF TRUTH
 *   Artwork : the icon design project (IcoMoon export, 214 glyphs). Each glyph carries the
 *             ORIGINAL 24x24 SVG as a tagged AST — real paths, groups, clipPaths — not the
 *             single-path flattening the shipped icon font did.
 *   Names   : the PRODUCTION class names in
 *             hubexo/frontendweb_react_tnlm -> apps/onebid/src/styles/_tnlm-font.scss.
 *             Both apps ship an identical 214-class set (onebid == leadmanager, verified), so
 *             the icons are genuinely shared and live under _shared/.
 *
 * MAP BY NAME, NEVER BY CODEPOINT. The design project runs 0xF000+ while the shipped font runs
 * 0xE900+ in a different order: they are different export runs of the same artwork. Matching on
 * codepoint would silently swap every icon's identity.
 *
 * Colour: monochrome by design — no glyph carries a concrete fill, and every child shape already
 * resolves to fill/stroke="currentColor", so the icons inherit text colour exactly like the font.
 * Nothing is injected on the root.
 *
 * Two Figma export artifacts are dropped, both verified no-ops:
 *   - 30 hairline guide rects (fill:none, stroke-width <= 0.2) — a faint frame box otherwise
 *   - 5 full-coverage <mask> elements. NOT cosmetic: without style="mask-type:alpha" a mask
 *     falls back to luminance, and the source sets color="#000000" on it, so currentColor
 *     resolved to black and hid icon-win completely. A mask that is not full-coverage is kept
 *     and warned about.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.env.ICON_SOURCE || '/Users/bciasia/Documents/Repository/icon for agent/untitled-project.icomoon.json';
const SCSS = process.env.ICON_CLASSES || '/Users/bciasia/Documents/Repository/frontendweb_react_tnlm/apps/onebid/src/styles/_tnlm-font.scss';
const ICON_DIR = path.join(ROOT, 'design-system/_shared/icons');
const ASSETS = path.join(ROOT, 'design-system/_shared/assets.json');

for (const [label, p] of [['ICON_SOURCE', SRC], ['ICON_CLASSES', SCSS]]) {
  if (!fs.existsSync(p)) {
    console.error(`${label} not found: ${p}\nPass it explicitly: ${label}="..." node scripts/extract-icons.mjs`);
    process.exit(1);
  }
}

const num = (n) => { const r = Math.round(Number(n) * 1000) / 1000; return Object.is(r, -0) ? 0 : r; };
const pt = (p) => `${num(p[0])} ${num(p[1])}`;

const toPathD = (subpaths) => subpaths.map((sp) => {
  let d = `M${pt(sp.start)}`;
  for (const c of sp.cmds || []) {
    const a = c.args[0];
    if (c.tag === 'LineTo') d += `L${pt(a.point)}`;
    else if (c.tag === 'BezierCurveTo') { const p = a.args ? a.args[0] : a; d += `C${pt(p.c1)} ${pt(p.c2)} ${pt(p.end)}`; }
    else if (c.tag === 'EllipticArcTo') d += `A${num(a.rx)} ${num(a.ry)} ${num(a.phi)} ${a.fA ? 1 : 0} ${a.fS ? 1 : 0} ${pt(a.end)}`;
    else throw new Error(`unknown path command ${c.tag}`);
  }
  if (sp.endings?.tag === 'Connected') d += 'Z';
  return d;
}).join('');

const colour = (c) => {
  const v = c.r <= 1 && c.g <= 1 && c.b <= 1 ? 255 : 1;
  const h = (x) => Math.round(x * v).toString(16).padStart(2, '0');
  return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
};

const attrValue = (v) => {
  if (v.tag === 'StringValue') return String(v.args[0]);
  const i = v.args[0];
  if (i == null) return '';
  if (typeof i !== 'object') return String(i);
  switch (i.tag) {
    case undefined: return `${num(i.minX)} ${num(i.minY)} ${num(i.width)} ${num(i.height)}`;
    case 'ViewBox': { const b = i.args[0]; return `${num(b.minX)} ${num(b.minY)} ${num(b.width)} ${num(b.height)}`; }
    case 'Paint': {
      const p = i.args[0];
      if (!p || p.tag === 'NoPaint') return 'none';
      if (p.tag === 'Color') return colour(p.args[0]);
      if (p.tag === 'Color-v1') return colour(p.args[0].args[0]);
      return 'currentColor';
    }
    case 'Color-v1': return colour(i.args[0].args[0]);
    case 'ColorReference': case 'AutomaticColor': return 'currentColor';
    case 'Length': return String(num(i.args[0].args[0]));
    case 'Float': return String(num(i.args[0]));
    case 'Transform': { const m = i.args[0]; return `matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(num).join(' ')})`; }
    case 'Paths': return toPathD(i.args[0]);
    case 'Units': return i.args[0].tag === 'UserSpaceOnUse' ? 'userSpaceOnUse' : 'objectBoundingBox';
    case 'Points': return i.args[0].map((p) => `${num(p[0])},${num(p[1])}`).join(' ');
    case 'FillRule': return i.args[0].tag === 'EvenOdd' ? 'evenodd' : 'nonzero';
    default: throw new Error(`unknown attribute value type ${i.tag}`);
  }
};

const warnings = [];
const DROP_ATTR = new Set(['id', 'data-name', 'class', 'version', 'xmlns:xlink']);

const isGuideRect = (e) => {
  if (e.tagName !== 'rect') return false;
  const g = (k) => (e.attributes?.[k] ? attrValue(e.attributes[k]) : null);
  const sw = parseFloat(g('stroke-width'));
  return g('fill') === 'none' && g('stroke') && Number.isFinite(sw) && sw <= 0.2;
};

const isTrivialMask = (e, name) => {
  if (e.tagName !== 'mask') return false;
  const rects = [];
  (function find(el) {
    if (el.tagName === 'rect') rects.push(el);
    (el.children || []).forEach((c) => { if (c.tag === 'Element') find(c.args[0]); });
  })(e);
  const covers = rects.some((r) => {
    const n = (k) => parseFloat(r.attributes?.[k] ? attrValue(r.attributes[k]) : '0');
    return n('width') >= 24 && n('height') >= 24;
  });
  if (!covers) warnings.push(`${name}: <mask> is not full-coverage — kept, verify by eye`);
  return covers;
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const serialize = (n, isRoot, name) => {
  if (n.tag !== 'Element') return '';
  const e = n.args[0];
  if (isGuideRect(e) || isTrivialMask(e, name)) return '';
  const attrs = [];
  for (const [k, v] of Object.entries(e.attributes || {})) {
    if (DROP_ATTR.has(k) && !(k === 'id' && /clipPath|linearGradient/i.test(e.tagName))) continue;
    if (k === 'mask' || k === 'color') continue;
    if (k === 'style' && /mask-image|mask-type/.test(attrValue(v))) continue;
    attrs.push(`${k}="${esc(attrValue(v))}"`);
  }
  if (isRoot && !attrs.some((a) => a.startsWith('xmlns='))) attrs.unshift('xmlns="http://www.w3.org/2000/svg"');
  const kids = (e.children || []).map((c) => serialize(c, false, name)).filter(Boolean).join('');
  if (!kids && ['g', 'defs', 'mask', 'clipPath'].includes(e.tagName)) return '';
  return kids ? `<${e.tagName} ${attrs.join(' ')}>${kids}</${e.tagName}>` : `<${e.tagName} ${attrs.join(' ')}/>`;
};

/* ------------------------------------------------------------------ names */
// Repo standard (AGENTS.md) is kebab-case for asset filenames. Four production classes are not
// kebab-case — view_kanban, deal_data_field, plus_circle, miniCompany — so the DS name is
// normalised and the production class is recorded as fe_class instead of being inferred from the
// filename. The filename already differs from the class for all 214 anyway (the `icon-` prefix),
// so the mapping has to be data regardless; this keeps it honest for the four odd ones too.
const kebab = (s) => s
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  .replace(/_/g, '-')
  .toLowerCase()
  .replace(/-+/g, '-');

const normKey = (s) => s.toLowerCase().replace(/[-_]/g, '');
const feClasses = [...fs.readFileSync(SCSS, 'utf8').matchAll(/&\.([a-zA-Z0-9_-]+):before/g)].map((m) => m[1]);
const byKey = new Map(feClasses.map((n) => [normKey(n), n]));

const project = JSON.parse(fs.readFileSync(SRC, 'utf8'));
fs.rmSync(ICON_DIR, { recursive: true, force: true });
fs.mkdirSync(ICON_DIR, { recursive: true });

const icons = [];
for (const g of project.glyphs) {
  const feClass = byKey.get(normKey(g.extras.name));
  if (!feClass) { warnings.push(`${g.extras.name}: no matching production class — SKIPPED`); continue; }
  const name = kebab(feClass);
  const file = `icon-${name}.svg`;
  fs.writeFileSync(path.join(ICON_DIR, file), serialize(g.node, true, name) + '\n');
  icons.push({ name, file, fe_class: feClass, viewBox: '0 0 24 24' });
}
icons.sort((a, b) => a.name.localeCompare(b.name));

/* ------------------------------------------------------- assets.json + ds.json */
const srcHash = crypto.createHash('sha256').update(fs.readFileSync(SRC)).digest('hex').slice(0, 16);
fs.writeFileSync(ASSETS, JSON.stringify({
  _note: 'Index of the FULL tnlm icon set (all 214 glyphs of the font both apps ship). This is the SOURCE: scripts/build-ds-icons.mjs copies the subset each app uses into design-system/<ds>/assets/icons/ and writes ds.json -> icons[]. Pages and agents read a DS\'s own folder, not this one. A brand-new icon waits in _shared/_proposed/ until promoted. GENERATED by scripts/extract-icons.mjs — do not hand-edit; re-run the script, then npm run build:icons.',
  _naming: 'name = the DS name, kebab-case per the folder standard. fe_class = the class the front-end actually uses in _tnlm-font.scss, which is NOT always the same string: view_kanban, deal_data_field, plus_circle and miniCompany are not kebab-case in production. Read fe_class from here; never derive it from the filename.',
  provenance: {
    artwork: 'icon design project (IcoMoon export, 214 glyphs, original 24x24 SVG)',
    artwork_sha256_16: srcHash,
    names: 'hubexo/frontendweb_react_tnlm @ master a0c60e3 -> apps/onebid/src/styles/_tnlm-font.scss',
    shared_because: 'apps/onebid and apps/leadmanager ship an identical 214-class font (verified 0 difference), so the artwork is extracted once here; each DS carries only the subset its app uses (build-ds-icons.mjs)',
    refresh: 'node scripts/extract-icons.mjs && npm run build:icons',
    note: 'These SVGs are for the design system, mockups and handoff previews. The front-end keeps shipping the tnlm-icon font (74 KB woff, already integrated in both apps); it should NOT switch to 214 files. Two icon sources is the failure this repo already fought once with token builds.',
  },
  count: icons.length,
  icons,
}, null, 2) + '\n');

if (warnings.length) console.log('WARNINGS:\n  ' + warnings.join('\n  '));
console.log(`${icons.length} icons -> design-system/_shared/icons/`);
console.log(`renamed off the production spelling: ${icons.filter((i) => i.name !== i.fe_class).length}`);
console.log('next: npm run build:icons  (copies each app\'s subset into design-system/<ds>/assets/icons/)');
