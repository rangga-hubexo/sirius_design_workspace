#!/usr/bin/env node
/**
 * sync-master-tokens.mjs — keep the token block a master page carries equal to the token build.
 *
 * WHY. A master page is self-contained, so it carries its design system's tokens inline as
 * `<style id="<ds>-tokens">`. The design-creation agent builds every NEW page of a product from a
 * sibling master and keeps that sibling's <head> as it is; it inlines build/tokens.css only when the
 * page has no such block. So a master whose block is older than the build hands every new page a
 * stale token set: a token added since then is undefined there and renders nothing, with no error.
 * (HBXPILM-F-379, 2026-11-30: the asset-seasonal-* tokens (now asset-occasion-artwork-*) were used by the page and defined nowhere.)
 *
 * WHAT. For every master page of a product whose design system has build/tokens.css, replace the
 * inside of `<style id="<ds>-tokens">` with the current build. Pages with no such block are left
 * alone (the agent inlines the build into those itself).
 *
 * SAFE BY DEFAULT. If syncing would CHANGE or REMOVE a variable the page actually reads
 * (`var(--x` anywhere outside the block), that could move a pixel, so the page is reported and not
 * written (pass --force once the change is intended and the page has been re-verified). A variable
 * the page never reads is replaced freely: renaming an unused token moves nothing.
 *
 * Usage:  node scripts/sync-master-tokens.mjs            write
 *         node scripts/sync-master-tokens.mjs --check    exit 1 if any block is stale
 * Run after `npm run build:tokens`.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const FORCE = process.argv.includes('--force');
// A value may hold a quoted string with ';' inside it — every image token is url("data:image/webp;base64,…")
// — so quoted runs are matched whole; a bare [^;]+ compared only `url("data:image/webp` and never saw
// an image token change.
const vars = (css) => new Map([...css.matchAll(/(--[\w-]+)\s*:\s*((?:"[^"]*"|'[^']*'|[^;"'])+);/g)].map((m) => [m[1], m[2].trim()]));
const dirs = (d) => (existsSync(d) ? readdirSync(d).filter((n) => statSync(path.join(d, n)).isDirectory()) : []);

let stale = 0, written = 0, unsafe = 0, current = 0;
const productsRoot = path.join(root, 'products', 'master-design');
for (const product of dirs(productsRoot)) {
  const pj = path.join(productsRoot, product, 'product.json');
  if (!existsSync(pj)) continue;
  const ds = JSON.parse(readFileSync(pj, 'utf8')).design_system;
  const buildCss = ds && path.join(root, 'design-system', ds, 'build', 'tokens.css');
  if (!ds || !existsSync(buildCss)) continue;
  const css = readFileSync(buildCss, 'utf8').trim();
  const want = `\n/* design-system/${ds}/build/tokens.css — inlined by design-creation, do not edit here */\n${css}\n`;
  const wantVars = vars(css);
  const block = new RegExp(`(<style id="${ds}-tokens">)([\\s\\S]*?)(</style>)`);
  for (const platform of dirs(path.join(productsRoot, product))) {
    for (const page of dirs(path.join(productsRoot, product, platform))) {
      const file = path.join(productsRoot, product, platform, page, 'index.html');
      if (!existsSync(file)) continue;
      const html = readFileSync(file, 'utf8');
      const m = html.match(block);
      if (!m) continue;
      const id = `${product}/${platform}/${page}`;
      const have = vars(m[2]);
      // Current = every built variable present with the built value. Formatting, comments and
      // extra variables the page itself added do not make a block stale.
      if ([...wantVars].every(([k, v]) => have.get(k) === v)) { current++; continue; }
      // A variable the page never reads cannot move a pixel, whatever happens to it.
      const outside = html.replace(m[0], '');
      const used = (k) => outside.includes(`var(${k}`);
      const moved = [...have].filter(([k, v]) => (!wantVars.has(k) || wantVars.get(k) !== v) && used(k)).map(([k]) => k);
      if (moved.length && !FORCE) {
        unsafe++;
        console.log(`  UNSAFE ${id}: would change or remove ${moved.length} variable(s): ${moved.slice(0, 4).join(', ')}${moved.length > 4 ? ', …' : ''}`);
        continue;
      }
      stale++;
      const missing = [...wantVars.keys()].filter((k) => !have.has(k)).length;
      if (CHECK) { console.log(`  STALE  ${id}: ${missing} token(s) missing from its ${ds}-tokens block`); continue; }
      writeFileSync(file, html.replace(block, (_, a, _b, c) => a + want + c));
      written++;
      console.log(`  synced ${id}: +${missing} token(s)`);
    }
  }
}
console.log(`  master token blocks — ${current} current · ${CHECK ? `${stale} stale` : `${written} synced`} · ${unsafe} unsafe (not touched)`);
if (CHECK && stale) { console.error('  FAIL  run `npm run build:master-tokens` (after `npm run build:tokens`)'); process.exit(1); }
