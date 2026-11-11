/**
 * Gives each tnlm-font design system its OWN icon folder: copies, from the full shared set in
 * design-system/_shared/icons/, exactly the icons its front-end app uses into
 * design-system/<ds>/assets/icons/, and writes ds.json -> icons[] to match.
 *
 * Usage:  npm run build:icons                 (scan the front end, copy, write ds.json)
 *         npm run build:icons -- --check      (repo-only consistency check; part of npm run check)
 *         FE_REPO=/path/to/frontendweb_react_tnlm FE_REF=origin/master npm run build:icons
 *
 * WHICH ICONS A DS CARRIES — the union of three sources, each recorded in ds.json -> iconsProvenance:
 *   1. code     : every glyph the app's source renders, read from FE_REPO at FE_REF (default
 *                 origin/master — the shipped code, not whatever the local checkout is on; the files
 *                 are read with `git archive`, so the local working tree is never touched).
 *   2. capture  : every glyph production was SEEN rendering — icons.json (gen_assets.py in the agents
 *                 workspace), including its unresolved[] rows, which are exactly the glyphs a new
 *                 capture saw that this folder does not hold yet.
 *   3. pinned   : ds.json -> iconsPinned[], hand-maintained. The only way to give a DS an icon its
 *                 app does not use yet (a design that introduces one). Kept as-is by this script.
 *
 * WHAT COUNTS AS "THE CODE USES IT" — a glyph name in an icon context, never a bare word:
 *   - a string literal that is the value of an icon prop / key (icon="x", icon: "x", startIcon=…,
 *     including both arms of a ternary), on a line with TNLMIcon, or inside a className carrying
 *     tnlm-font;
 *   - SCSS `.tnlm-font.x`, or a stylesheet reusing the glyph's codepoint (content: "\e9xx");
 *   - a template literal in an icon context, `arrow-${open ? "down" : "right"}`: the literal arms are
 *     expanded; an opaque `sort-table-${order}` matches every glyph with that prefix.
 *   A bare word is NOT evidence: 47 glyph names are also English words (bold, contact, login, number…)
 *   that occur all over the source as copy, style values and routes. Files that list every glyph by
 *   construction are skipped too: global.d.ts (the icon-name type union), assets/svgLib.js (a separate
 *   SVG path library, not the font), pages/Documentation/ (the developer icon gallery), tests.
 *
 * The files are byte-identical copies of _shared/icons/ — same `icon-<name>.svg` filename, same
 * artwork. `--check` fails on any drift: a missing or extra file, a file that differs from the shared
 * one, or ds.json icons[] disagreeing with the folder. So a hand-dropped file is caught, not lost.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHARED_DIR = path.join(ROOT, 'design-system/_shared/icons');
const ASSETS = path.join(ROOT, 'design-system/_shared/assets.json');
const FE_REPO = process.env.FE_REPO || path.resolve(ROOT, '../frontendweb_react_tnlm');
const FE_REF = process.env.FE_REF || 'origin/master';
const CHECK = process.argv.includes('--check');

// design system -> the front-end app (apps/<app>) that renders it. Both ship the same tnlm-font.
const TARGETS = {
  atlas: { product: 'leadmanager', app: 'leadmanager' },
  antares: { product: 'bidocean', app: 'onebid' },
};

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const writeJson = (p, j) => fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
const shared = readJson(ASSETS).icons;                    // [{ name, file, fe_class }]
const sharedNames = new Set(shared.map((i) => i.name));
const dsPaths = (ds) => {
  const dir = path.join(ROOT, 'design-system', ds);
  return { dir, dsJson: path.join(dir, 'ds.json'), iconsJson: path.join(dir, 'icons.json'), out: path.join(dir, 'assets/icons') };
};

/* ================================================================== --check */
if (CHECK) {
  const errors = [];
  for (const ds of Object.keys(TARGETS)) {
    const p = dsPaths(ds);
    const want = readJson(p.dsJson).icons || [];
    const wantFiles = new Set(want.map((n) => `icon-${n}.svg`));
    const have = fs.existsSync(p.out) ? fs.readdirSync(p.out).filter((f) => !f.startsWith('.')) : [];
    for (const n of want) if (!sharedNames.has(n)) errors.push(`${ds}: ds.json icons[] names "${n}", which is not in _shared/assets.json`);
    for (const f of wantFiles) {
      const fp = path.join(p.out, f);
      if (!fs.existsSync(fp)) { errors.push(`${ds}: assets/icons/${f} missing (in ds.json icons[])`); continue; }
      const sp = path.join(SHARED_DIR, f);
      if (fs.existsSync(sp) && !fs.readFileSync(fp).equals(fs.readFileSync(sp))) errors.push(`${ds}: assets/icons/${f} differs from _shared/icons/${f}`);
    }
    for (const f of have) if (!wantFiles.has(f)) errors.push(`${ds}: assets/icons/${f} is not in ds.json icons[] — hand-added? use ds.json iconsPinned[] and re-run npm run build:icons`);
    if (fs.existsSync(p.iconsJson)) {
      for (const i of readJson(p.iconsJson).icons || []) {
        if (!want.includes(i.name)) errors.push(`${ds}: icons.json (captured) has "${i.name}" but ds.json icons[] does not — re-run npm run build:icons`);
      }
    }
    if (!errors.length) console.log(`  ${ds}: ${want.length} icons · folder == ds.json icons[] · byte-identical to _shared`);
  }
  if (errors.length) { console.error('build-ds-icons --check FAILED:\n  ' + errors.join('\n  ')); process.exit(1); }
  process.exit(0);
}

/* ============================================================ read the front end */
const git = (...a) => execFileSync('git', ['-C', FE_REPO, ...a], { encoding: 'utf8' }).trim();
if (!fs.existsSync(path.join(FE_REPO, '.git'))) {
  console.error(`FE_REPO is not a git checkout: ${FE_REPO}\nPass it explicitly: FE_REPO="..." npm run build:icons`);
  process.exit(1);
}
const feCommit = git('rev-parse', '--short', FE_REF);
const feDate = git('log', '-1', '--format=%cs', FE_REF);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-icons-'));
const apps = [...new Set(Object.values(TARGETS).map((t) => t.app))];
execFileSync('sh', ['-c', `git -C "$1" archive "$2" ${apps.map((a) => `apps/${a}/src`).join(' ')} | tar -x -C "$3"`, 'sh', FE_REPO, FE_REF, tmp]);

const SKIP_DIR = new Set(['node_modules', '__tests__', '__mocks__', 'test', 'Documentation']);
const SKIP_FILE = /(\.test\.|\.spec\.|\.stories\.|^global\.d\.ts$|^svgLib\.js$|^_tnlm-font\.scss$)/;
const listFiles = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return SKIP_DIR.has(e.name) ? [] : listFiles(p);
  return /\.(tsx?|jsx?|s?css)$/.test(e.name) && !SKIP_FILE.test(e.name) ? [p] : [];
});

const STR = /"([^"\n]*)"|'([^'\n]*)'|`([^`\n]*)`/g;
const ICON_CTX = /(icon\w*\s*[:=]\s*\{?[^;]*$)/i;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const tokenRe = (n) => new RegExp(`(?<![\\w-])${esc(n)}(?![\\w-])`);

function scanApp(app) {
  const src = path.join(tmp, 'apps', app, 'src');
  const scss = fs.readFileSync(path.join(src, 'styles/_tnlm-font.scss'), 'utf8');
  const codepoint = new Map([...scss.matchAll(/&\.([\w-]+):before\s*\{\s*content:\s*"\\(\w+)"/g)].map((m) => [m[1], m[2].toLowerCase()]));
  const byClass = new Map(shared.map((i) => [i.fe_class, i.name]));
  const used = new Map();                                  // name -> first evidence "path:line"
  const hit = (cls, where) => { const n = byClass.get(cls); if (n && !used.has(n)) used.set(n, where); };
  const classes = shared.map((i) => i.fe_class);

  for (const file of listFiles(src)) {
    const rel = path.relative(tmp, file);
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    const isCss = /\.s?css$/.test(file);
    let carry = 0;   // lines left inside a multi-line `icon={ cond ? "a" : "b" }` expression
    lines.forEach((line, idx) => {
      const opened = /icon\w*\s*[:=]\s*\{?\s*$/i.test(line);
      const inCarry = carry > 0;
      carry = opened ? 6 : (carry > 0 && !/^\s*\}/.test(line) ? carry - 1 : 0);
      const where = `${rel}:${idx + 1}`;
      if (isCss) {
        for (const c of classes) {
          if (new RegExp(`\\.tnlm-font\\.${esc(c)}(?![\\w-])`).test(line)) hit(c, where);
          const cp = codepoint.get(c);
          if (cp && new RegExp(`content:\\s*["']\\\\${cp}["']`, 'i').test(line)) hit(c, where);
        }
        return;
      }
      for (const m of line.matchAll(STR)) {
        const s = m[1] ?? m[2] ?? m[3];
        const pre = line.slice(0, m.index);
        const iconCtx = ICON_CTX.test(pre) || /tnlm-font/.test(pre) || /TNLMIcon/.test(line) || (inCarry && /^\s*[?:]/.test(line));
        // template literal with ${…} in an icon context: expand literal arms, else prefix-match
        if (m[3] !== undefined && s.includes('${') && (iconCtx || /tnlm-font/.test(s))) {
          const t = /^(.*?)\$\{([^}]*)\}(.*)$/.exec(s);
          if (t) {
            const [, head, expr, tail] = t;
            const arms = [...expr.matchAll(/["']([\w-]+)["']/g)].map((a) => a[1]);
            if (arms.length) arms.forEach((a) => hit(`${head}${a}${tail}`, where));
            else if (head.length >= 3 && !tail) classes.filter((c) => c.startsWith(head)).forEach((c) => hit(c, where));
          }
          continue;
        }
        if (/tnlm-font/.test(s) || /tnlm-font/.test(pre)) {
          for (const c of classes) if (tokenRe(c).test(s)) hit(c, where);
        } else if (iconCtx && byClass.has(s)) {
          hit(s, where);
        }
      }
    });
  }
  return used;
}

/* ================================================================ write each DS */
const assetsShared = new Map(shared.map((i) => [i.name, i]));
try {
  for (const [ds, t] of Object.entries(TARGETS)) {
    const p = dsPaths(ds);
    const dsj = readJson(p.dsJson);
    const code = scanApp(t.app);
    const idx = fs.existsSync(p.iconsJson) ? readJson(p.iconsJson) : { icons: [], unresolved: [] };
    const capture = new Set([...(idx.icons || []), ...(idx.unresolved || [])].map((i) => i.name));
    const pinned = new Set(dsj.iconsPinned || []);
    const all = new Set([...code.keys(), ...capture, ...pinned]);
    const unknown = [...all].filter((n) => !sharedNames.has(n));
    if (unknown.length) throw new Error(`${ds}: not in _shared/assets.json, cannot copy: ${unknown.join(', ')}`);
    const names = [...all].sort();

    fs.rmSync(p.out, { recursive: true, force: true });
    fs.mkdirSync(p.out, { recursive: true });
    for (const n of names) fs.copyFileSync(path.join(SHARED_DIR, assetsShared.get(n).file), path.join(p.out, assetsShared.get(n).file));

    const captureOnly = [...capture].filter((n) => !code.has(n)).sort();
    dsj.icons = names;
    dsj._iconsNote = `GENERATED by scripts/build-ds-icons.mjs — do not hand-edit icons[] or assets/icons/. The ${names.length} tnlm-font glyphs apps/${t.app} uses, copied byte-for-byte from design-system/_shared/icons/ (the full 214-glyph set) into assets/icons/icon-<name>.svg. To carry an icon the app does not use yet, add its name to iconsPinned[] and re-run npm run build:icons.`;
    dsj.iconsPinned = [...pinned].sort();
    dsj.iconsProvenance = {
      code: { repo: 'hubexo/frontendweb_react_tnlm', ref: FE_REF, commit: feCommit, committed: feDate, app: `apps/${t.app}/src`, count: code.size },
      capture: { from: 'icons.json (gen_assets.py, production baselines)', count: capture.size, not_seen_in_code: captureOnly },
      pinned: pinned.size,
      total: names.length,
    };
    writeJson(p.dsJson, dsj);
    console.log(`${ds} <- apps/${t.app}@${feCommit}: ${names.length} icons (code ${code.size} · capture ${capture.size}${captureOnly.length ? ` (${captureOnly.length} not in code: ${captureOnly.join(', ')})` : ''} · pinned ${pinned.size})`);
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(`front end read at ${FE_REF} = ${feCommit} (${feDate}); unused by both apps stay only in _shared/icons/.`);
