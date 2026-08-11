/**
 * Extracts the NON-ICON SVG assets (illustrations, logos, masks, feature art) out of the
 * front-end repo into design-system/_shared/media/ plus the per-DS assets/ folders, and writes
 * the generated indexes (_shared/media.json, design-system/<ds>/media.json) and each DS's
 * ds.json -> media[] adoption list.
 *
 * Usage:  node scripts/extract-assets.mjs            # write
 *         node scripts/extract-assets.mjs --check     # verify the committed output is not stale
 *         FE_ONEBID="..." FE_LEADMANAGER="..." node scripts/extract-assets.mjs
 *
 * WHY A SCRIPT AND NOT A ONE-OFF COPY: same reason as extract-icons.mjs — these files are a COPY
 * of an upstream source, so they go stale silently. Re-running this is the refresh path, and the
 * provenance block it writes is how staleness gets noticed.
 *
 * WHY THIS IS NOT extract-icons.mjs, AND NOT _shared/icons/
 *   _shared/icons/ is GENERATED from the IcoMoon project and extract-icons.mjs starts with
 *   `fs.rmSync(ICON_DIR, ...)`. Anything hand-dropped in there is deleted on the next refresh.
 *   It is also a different asset CLASS: those 214 are monochrome 24x24 currentColor font glyphs.
 *   These are multi-colour art with varied viewBox and no counterpart in the tnlm-icon font, so
 *   they need their own home. Because they are absent from the font there is no second icon
 *   source to create here — the objection recorded in assets.json's provenance note is about the
 *   font glyphs and does not apply to this set.
 *
 * SOURCE OF TRUTH
 *   Artwork + names : hubexo/frontendweb_react_tnlm -> apps/<app>/src/assets/**\/*.svg
 *   The front-end filenames are the production truth and are recorded verbatim as `fe_path`.
 *   They are NOT the DS name: 38 are snake_case, 15 mix snake+camel, 5 carry capitals. Per
 *   AGENTS.md the DS name is kebab-case with a type prefix, so the two strings differ for most
 *   files. Read fe_path from the index; never derive it from the DS name, or vice versa.
 *
 * SHARED VS DS-SPECIFIC is decided by the files, not by taste: a file present and BYTE-IDENTICAL
 * in both apps is shared and lands once in _shared/media/. A file only one app ships is that
 * product's DS asset. A file present in both but with DIFFERENT bytes is a genuine fork — the
 * script refuses to guess which one wins, skips it, and warns. (At the time of writing: 125
 * shared, 2 onebid-only, 0 forked.)
 *
 * TYPE PREFIXES. AGENTS.md fixes the shape ("kebab-case with a type prefix") and names icon-/img-
 * as examples. `icon-` is already taken by the font glyph set, and reusing it would be actively
 * wrong: 11 of these files kebab down to a name that already exists in _shared/icons/
 * (arrow-down, briefcase, lock, task, export, ...). The prefix is what keeps them apart.
 *   illus-  empty/error/onboarding illustrations
 *   logo-   product and brand wordmarks
 *   mask-   SVG masks used as decoration (svg-icon-mask/, side-mask/)
 *   img-    everything else (feature art, mocks, emoji, file-type, state art)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

// app -> the design system that owns its product-specific assets (registry.json: bidocean=antares,
// leadmanager=atlas). Keyed by app folder because that is what exists on disk in the FE repo.
const APPS = [
  { app: 'onebid', ds: 'antares', src: process.env.FE_ONEBID || '/Users/bciasia/Documents/Repository/frontendweb_react_tnlm/apps/onebid/src/assets' },
  { app: 'leadmanager', ds: 'atlas', src: process.env.FE_LEADMANAGER || '/Users/bciasia/Documents/Repository/frontendweb_react_tnlm/apps/leadmanager/src/assets' },
];

for (const { app, src } of APPS) {
  if (!fs.existsSync(src)) {
    console.error(`assets source for ${app} not found: ${src}\nPass it explicitly: FE_${app.toUpperCase()}="..." node scripts/extract-assets.mjs`);
    process.exit(1);
  }
}

const SHARED_DIR = path.join(ROOT, 'design-system/_shared/media');
const SHARED_INDEX = path.join(ROOT, 'design-system/_shared/media.json');
const dsDir = (ds) => path.join(ROOT, 'design-system', ds, 'assets');
const dsIndex = (ds) => path.join(ROOT, 'design-system', ds, 'media.json');

const warnings = [];
const renamed = [];

/* ------------------------------------------------------------------- naming */
const kebab = (s) => s
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  .replace(/[_\s]+/g, '-')
  .toLowerCase()
  .replace(/-+/g, '-')
  .replace(/^-|-$/g, '');

// Folders that carry no naming meaning: they are just where the FE happened to put things.
const NOISE_DIRS = new Set(['', '.', 'assets', 'svg', 'png']);

// Judgement calls the mechanical transform cannot make. Each one is REPORTED on every run, and
// fe_path in the index still records the production spelling, so nothing is hidden.
const OVERRIDES = {
  // Hubexo wordmark whose filename omits "logo" — it is a logo, not generic art. (Three distinct
  // Hubexo wordmarks ship: 336x121 here, 686x178 as hubexo_text_logo, 200x45 for LeadManager.)
  'hubexo-text.svg': 'logo-hubexo',
  // Production typos. Fixed in the DS name so pages do not inherit a misspelling; fe_path keeps
  // the real filename, which is what the front-end still imports.
  'svg/illustration_denided.svg': 'illus-denied',
};
const GROUP_FIXES = { 'recomendation-system': 'recommendation' }; // production typo in the folder name

const dsName = (rel) => {
  if (OVERRIDES[rel]) return OVERRIDES[rel];
  const file = path.basename(rel);
  const rawGroup = path.basename(path.dirname(rel));
  const group = NOISE_DIRS.has(rawGroup) ? '' : kebab(GROUP_FIXES[rawGroup] || rawGroup);
  let s = kebab(file.replace(/\.svg$/i, ''));
  let prefix;

  if (rawGroup.includes('mask')) {
    prefix = 'mask'; // masks are named by what they mask; the group is the type, not a namespace
    return `${prefix}-${s}`;
  }
  if (/^illustration-/.test(s) || /-illustration$/.test(s)) {
    prefix = 'illus';
    s = s.replace(/^illustration-/, '').replace(/-illustration$/, '');
  } else if (s.includes('logo')) {
    prefix = 'logo';
    s = s.replace(/-?logo-?/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  } else {
    prefix = 'img';
  }
  // Namespace with the feature folder unless the filename already says it (dashboard/dashboard-*).
  if (group && !s.startsWith(group.split('-')[0])) s = `${group}-${s}`;
  return `${prefix}-${s}`;
};

const typeOf = (name) => name.split('-')[0].replace('illus', 'illustration').replace('img', 'image');

/* -------------------------------------------------------------------- probe */
const listSvg = (root) => {
  const out = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.isFile() && e.name.toLowerCase().endsWith('.svg')) out.push(path.relative(root, p).split(path.sep).join('/'));
    }
  })(root);
  return out.sort();
};

// viewBox is what a consumer needs to place the art. Two files ship width/height only; record
// null rather than inventing one, and say so.
const viewBoxOf = (svg, rel) => {
  const vb = svg.match(/viewBox\s*=\s*"([^"]+)"/i);
  if (vb) return vb[1].trim().replace(/\s+/g, ' ');
  const w = svg.match(/\bwidth\s*=\s*"([\d.]+)/i);
  const h = svg.match(/\bheight\s*=\s*"([\d.]+)/i);
  warnings.push(`${rel}: no viewBox${w && h ? ` (width/height ${w[1]}x${h[1]} only)` : ''} — recorded as null`);
  return null;
};

const files = new Map(); // rel -> { app -> {buf, sha} }
for (const { app, src } of APPS) {
  for (const rel of listSvg(src)) {
    const buf = fs.readFileSync(path.join(src, rel));
    if (!files.has(rel)) files.set(rel, {});
    files.get(rel)[app] = { buf, sha: crypto.createHash('sha256').update(buf).digest('hex') };
  }
}

/* ----------------------------------------------------------------- classify */
const shared = [];
const perDs = Object.fromEntries(APPS.map(({ ds }) => [ds, []]));

for (const rel of [...files.keys()].sort()) {
  const got = files.get(rel);
  const apps = Object.keys(got);
  const name = dsName(rel);
  const file = `${name}.svg`;
  const svg = got[apps[0]].buf.toString('utf8');
  const row = { name, file, fe_path: rel, type: typeOf(name), viewBox: viewBoxOf(svg, rel), bytes: got[apps[0]].buf.length };

  if (path.basename(rel, '.svg') !== name) renamed.push(`${rel} -> ${file}`);

  if (apps.length === APPS.length) {
    const shas = new Set(apps.map((a) => got[a].sha));
    if (shas.size > 1) {
      warnings.push(`${rel}: present in both apps with DIFFERENT bytes — forked upstream, SKIPPED (resolve in the FE repo first)`);
      continue;
    }
    shared.push({ ...row, _buf: got[apps[0]].buf });
  } else {
    const ds = APPS.find((a) => a.app === apps[0]).ds;
    perDs[ds].push({ ...row, _buf: got[apps[0]].buf, _app: apps[0] });
  }
}

// A name collision would silently overwrite one asset with another — never let that pass.
for (const [label, rows] of [['_shared/media', shared], ...Object.entries(perDs).map(([ds, r]) => [`${ds}/assets`, r])]) {
  const seen = new Map();
  for (const r of rows) {
    if (seen.has(r.file)) {
      console.error(`name collision in ${label}: ${r.file} <- ${seen.get(r.file)} AND ${r.fe_path}`);
      process.exit(1);
    }
    seen.set(r.file, r.fe_path);
  }
}

/* -------------------------------------------------------------------- write */
// Hash the SOURCE set (paths + content), so a changed, added or removed upstream file moves it.
const srcDigest = (() => {
  const h = crypto.createHash('sha256');
  for (const rel of [...files.keys()].sort()) {
    h.update(rel);
    for (const app of Object.keys(files.get(rel)).sort()) h.update(files.get(rel)[app].sha);
  }
  return h.digest('hex').slice(0, 16);
})();

const strip = (rows) => rows.map(({ _buf, _app, ...r }) => r);

const indexFor = (scope, rows, extra) => ({
  _note: scope === 'shared'
    ? 'Index of SHARED non-icon SVG assets (illustrations, logos, masks, feature art) used by MORE THAN ONE design system. Files live ONCE under _shared/media/ and are never copied into a DS. A DS adopts an asset by adding its name to ds.json -> media[]. GENERATED by scripts/extract-assets.mjs — do not hand-edit; re-run the script.'
    : `Index of assets specific to ${scope} (shipped by only that product's app, so not shared). Files live under design-system/${scope}/assets/. GENERATED by scripts/extract-assets.mjs — do not hand-edit; re-run the script.`,
  _naming: 'name = the DS name: kebab-case with a type prefix per AGENTS.md (illus- · logo- · mask- · img-). fe_path = the path the front-end actually imports today, relative to apps/<app>/src/assets/, which for most files is NOT the same string (snake_case, camelCase and capitals all occur upstream). Read fe_path from here; never derive it from the DS name. The prefix is load-bearing: 11 of these kebab down to a name that already exists in _shared/icons/ as a font glyph.',
  provenance: {
    source: 'hubexo/frontendweb_react_tnlm -> apps/{onebid,leadmanager}/src/assets/**/*.svg',
    source_sha256_16: srcDigest,
    shared_rule: 'present and byte-identical in both apps = shared; present in one app = that product\'s DS; present in both with different bytes = forked upstream, skipped with a warning',
    refresh: 'node scripts/extract-assets.mjs',
    note: 'These are the assets that have NO counterpart in the tnlm-icon font — the font glyphs live in _shared/icons/ and are generated separately by extract-icons.mjs. Keep the two sets apart: _shared/icons/ is wiped and regenerated on every icon refresh, so an asset dropped in there is lost silently.',
    ...extra,
  },
  count: rows.length,
  assets: strip(rows),
});

const outputs = [
  { dir: SHARED_DIR, index: SHARED_INDEX, rows: shared, json: indexFor('shared', shared) },
  ...Object.entries(perDs).filter(([, r]) => r.length).map(([ds, r]) => ({
    dir: dsDir(ds), index: dsIndex(ds), rows: r,
    json: indexFor(ds, r, { ds_specific_because: `only apps/${r[0]._app} ships these files; the other app does not` }),
  })),
];

const serialize = (j) => JSON.stringify(j, null, 2) + '\n';

if (CHECK) {
  let stale = 0;
  for (const { index, rows, dir, json } of outputs) {
    if (!fs.existsSync(index) || fs.readFileSync(index, 'utf8') !== serialize(json)) {
      console.error(`STALE: ${path.relative(ROOT, index)} does not match the source`);
      stale++;
      continue;
    }
    for (const r of rows) {
      const p = path.join(dir, r.file);
      if (!fs.existsSync(p) || !fs.readFileSync(p).equals(r._buf)) {
        console.error(`STALE: ${path.relative(ROOT, p)} missing or differs from the source`);
        stale++;
      }
    }
  }
  if (stale) {
    console.error(`\n${stale} stale output(s) — run: node scripts/extract-assets.mjs`);
    process.exit(1);
  }
  console.log('assets in sync with the front-end source');
  process.exit(0);
}

// _shared/media/ is fully owned by this script, so regenerate it clean. The per-DS assets/ folders
// are NOT — they may hold hand-added files — so only remove what a previous run of this script put
// there, read back from the index it wrote.
fs.rmSync(SHARED_DIR, { recursive: true, force: true });
fs.mkdirSync(SHARED_DIR, { recursive: true });

for (const { dir, index, rows, json } of outputs) {
  if (dir !== SHARED_DIR) {
    if (fs.existsSync(index)) {
      for (const old of JSON.parse(fs.readFileSync(index, 'utf8')).assets || []) {
        fs.rmSync(path.join(dir, old.file), { force: true });
      }
    }
    fs.mkdirSync(dir, { recursive: true });
  }
  for (const r of rows) fs.writeFileSync(path.join(dir, r.file), r._buf);
  fs.writeFileSync(index, serialize(json));
}

// Adoption, mirroring ds.json -> icons[]. Both design systems adopt every shared asset (both apps
// ship the identical set), and a DS additionally adopts its own product-specific files. Written by
// read-modify-write so extract-icons.mjs's icons[] survives, and vice versa.
for (const { ds } of APPS) {
  const p = path.join(ROOT, 'design-system', ds, 'ds.json');
  if (!fs.existsSync(p)) continue;
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  j.media = [...shared.map((r) => r.name), ...perDs[ds].map((r) => r.name)].sort((a, b) => a.localeCompare(b));
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
}

/* ------------------------------------------------------------------- report */
if (warnings.length) console.log('WARNINGS:\n  ' + warnings.join('\n  '));
console.log(`${shared.length} shared assets -> design-system/_shared/media/`);
for (const [ds, r] of Object.entries(perDs)) {
  if (r.length) console.log(`${r.length} ${ds}-only -> design-system/${ds}/assets/  (${r.map((x) => x.file).join(', ')})`);
}
const byType = shared.concat(...Object.values(perDs)).reduce((m, r) => ({ ...m, [r.type]: (m[r.type] || 0) + 1 }), {});
console.log(`by type: ${Object.entries(byType).map(([t, n]) => `${t}=${n}`).join(' ')}`);
console.log(`renamed off the production spelling: ${renamed.length}/${files.size}`);
console.log(`adopted by: ${APPS.map((a) => a.ds).join(', ')}`);
