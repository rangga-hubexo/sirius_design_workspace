#!/usr/bin/env node
/**
 * build-registry.mjs — build registry.json from the per-page meta.json files.
 *
 * meta.json is the source of truth for a page; registry.json is a GENERATED index
 * (committed on purpose, like design-system/<ds>/build/, because every agent reads it
 * first). That is what removes the merge-conflict class: on a conflict, regenerate —
 * never hand-merge.
 *
 * Usage:
 *   node scripts/build-registry.mjs           write registry.json + validate
 *   node scripts/build-registry.mjs --check   validate only; exit 1 on any error or drift
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const rj = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

const STATUS = ['draft', 'in-review', 'approved', 'archived'];
const TIERS = ['lite', 'core'];
const SOURCES = ['design', 'capture', 'template'];
const SEMVER = /^\d+\.\d+\.\d+$/;
const TICKET = /^[A-Z][A-Z0-9]+-\d+$/;
// A page's `ticket` may also name a STRATEGIC design (built in HDW before any Jira ticket exists):
// the HDW project id (a UUID) the agent stamps, or a roadmap record ref (SRSSANDBOX-F-2, PROD-E-12).
const STRATEGIC_REF = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[A-Z][A-Z0-9]+-[A-Z]-\d+)$/;
const PAGE_ANATOMY = ['index.html', 'handoff.html', 'meta.json', 'assets'];

const errors = [];
const warns = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warns.push(`${where}: ${msg}`);

/* ------------------------------------------------------------------ products */
const productsDir = path.join(ROOT, 'products', 'master-design');
const products = {};
const productRegions = {};   // kept OUT of `products`, which is written to registry.json verbatim
for (const product of fs.readdirSync(productsDir).sort()) {
  const pj = path.join(productsDir, product, 'product.json');
  if (!fs.existsSync(pj)) { err(product, 'product.json missing'); continue; }
  const p = rj(pj);
  if (p.id !== product) err(product, `product.json id "${p.id}" does not match its folder`);
  products[product] = {
    path: `products/master-design/${product}`,
    design_system: p.design_system,
    displayName: p.displayName,
    aliases: p.aliases ?? [],
  };
  // Region axis (region-split products): the design regions come from regionMap, like tiers from tierMap.
  // Locks live here too (region_locks / tier_locks: shell + pages.<page>), and every row names the capture
  // that proves each side — a lock whose evidence folder does not exist is a claim nobody can check.
  productRegions[product] = Object.keys(p.regionMap || {}).filter((k) => !k.startsWith('_'));
  for (const axis of ['region_locks', 'tier_locks']) {
    const block = p[axis];
    if (!block || typeof block !== 'object') continue;
    const rows = [...(block.shell || []), ...Object.values(block.pages || {}).flat()];
    for (const r of rows) {
      for (const [side, ref] of Object.entries(r.evidence || {})) {
        if (!ref || !fs.existsSync(path.join(ROOT, ref, 'baseline.html'))) {
          err(product, `${axis} ${r.id || r.surface}: evidence for ${side} "${ref}" has no baseline.html`);
        }
      }
    }
  }
}

/* --------------------------------------------------------------------- pages */
const pages = [];
const routesSeen = new Map();

for (const product of Object.keys(products)) {
  const pdir = path.join(productsDir, product);
  for (const platform of fs.readdirSync(pdir).filter((d) => d.startsWith('design-')).sort()) {
    const platDir = path.join(pdir, platform);
    for (const page of fs.readdirSync(platDir).filter((d) => !d.startsWith('.')).sort()) {
      const dir = path.join(platDir, page);
      if (!fs.statSync(dir).isDirectory()) continue;
      const id = `${product}/${platform}/${page}`;
      const rel = `products/master-design/${product}/${platform}/${page}`;
      const metaPath = path.join(dir, 'meta.json');
      if (!fs.existsSync(metaPath)) { err(id, 'meta.json missing'); continue; }
      const m = rj(metaPath);

      // page anatomy: exactly the four items
      const entries = fs.readdirSync(dir).filter((f) => f !== '.DS_Store').sort();
      const extra = entries.filter((e) => !PAGE_ANATOMY.includes(e));
      const missing = PAGE_ANATOMY.filter((e) => !entries.includes(e));
      if (missing.length) err(id, `page folder is missing ${missing.join(', ')}`);
      if (extra.length) err(id, `page folder has extra items: ${extra.join(', ')}`);

      // identity must agree with the path
      if (m.product !== product || m.platform !== platform || m.page !== page) {
        err(id, `meta.json identity (${m.product}/${m.platform}/${m.page}) does not match its folder`);
      }

      // lifecycle
      if (!STATUS.includes(m.status)) err(id, `status "${m.status}" is not one of ${STATUS.join(' | ')}`);
      if (!SEMVER.test(m.version ?? '')) err(id, `version "${m.version}" is not semver`);
      if (!Array.isArray(m.tiers) || !m.tiers.length) err(id, 'tiers[] must be a non-empty array');
      else for (const t of m.tiers) if (!TIERS.includes(t)) err(id, `tier "${t}" is not one of ${TIERS.join(' | ')}`);
      if (m.regions !== undefined) {
        const legal = productRegions[product] || [];
        if (!Array.isArray(m.regions) || !m.regions.length) err(id, 'regions[], when present, must be a non-empty array');
        else for (const g of m.regions) if (!legal.includes(g)) err(id, `region "${g}" is not in product.json regionMap (${legal.join(' | ') || 'none declared'})`);
      }

      // provenance
      if (!SOURCES.includes(m.source)) err(id, `source "${m.source}" is not one of ${SOURCES.join(' | ')}`);

      // ticket: a Jira key (or a strategic HDW project id / roadmap ref), or null while the page has not been touched by a design ticket
      if (m.ticket === '') err(id, 'ticket is "" — use null for "not yet worked", "" is only legal in templates/');
      else if (m.ticket !== null && !TICKET.test(m.ticket) && !STRATEGIC_REF.test(m.ticket)) err(id, `ticket "${m.ticket}" is not a Jira key, an HDW project id or a roadmap ref`);
      else if (m.ticket === null && m.source === 'design') err(id, 'ticket is null but source is "design" — a design change always has a ticket');

      // design system: null = inherit from product.json
      const ds = m.design_system ?? products[product].design_system;
      if (!ds) err(id, 'design system cannot be resolved (meta.design_system null and product.json has none)');
      if (m.design_system && m.design_system !== products[product].design_system && !m.migration) {
        err(id, `design_system "${m.design_system}" differs from the product's "${products[product].design_system}" without meta.migration = true`);
      }

      // route
      if (!m.route || !m.route.startsWith('/')) err(id, `route "${m.route}" must start with /`);
      else {
        const norm = m.route.replace(/:[A-Za-z0-9_]+/g, ':*');
        // A route is unique WITHIN a product: design-creation resolves the product first, then matches
        // the ticket's route to a master. Two products are two apps and legitimately share route shapes
        // (bidocean and leadmanager both serve /main/setting, /main/dashboard, …), so the key is
        // product + route, not route alone.
        //
        // …and within a product, per TIER: a tier whose layout is genuinely different is its own master at
        // the same route (leadmanager /main/dashboard is Dashboard in core, ProjectDashboardLite in lite).
        // design-creation's ticket names the tier, so product + route + tier resolves to one master. Two
        // masters collide only when their tiers overlap.
        const key = `${product} ${norm}`;
        const mine = Array.isArray(m.tiers) ? m.tiers : [];
        const clash = (routesSeen.get(key) || []).find((o) => o.tiers.some((t) => mine.includes(t)));
        if (clash) err(id, `route collides with ${clash.id} (normalised "${norm}", shared tier ${clash.tiers.filter((t) => mine.includes(t)).join(', ')})`);
        routesSeen.set(key, [...(routesSeen.get(key) || []), { id, tiers: mine }]);
      }

      // access — the capture agent uses this to decide how to reach the page
      if (!['public', 'authenticated', 'gate'].includes(m.access)) {
        err(id, `access "${m.access}" must be public | authenticated | gate`);
      }

      // debt[]: an approved page may carry debt, but every entry needs a follow-up ticket
      for (const [i, d] of (m.debt ?? []).entries()) {
        if (!d.rule) err(id, `debt[${i}] has no rule id`);
        if (m.status === 'approved' && !(d.follow_up && TICKET.test(d.follow_up))) {
          err(id, `debt[${i}] (${d.rule}) has no follow_up ticket, and the page is approved`);
        }
      }

      // reference: explicit join to the capture layer — never inferred from slug similarity
      if (m.reference) {
        const refDir = path.join(ROOT, m.reference);
        if (!fs.existsSync(refDir)) err(id, `reference "${m.reference}" does not exist`);
        else {
          const cmPath = path.join(refDir, 'capture-meta.json');
          if (!fs.existsSync(cmPath)) err(id, `reference "${m.reference}" has no capture-meta.json`);
          else {
            const back = rj(cmPath).master_page;
            if (back !== id) err(id, `capture-meta.json master_page is "${back}" — the back-pointer must be "${id}"`);
          }
        }
      } else if (m.source === 'capture') {
        err(id, 'source is "capture" but reference is null');
      } else {
        warn(id, 'no capture reference yet — pixel truth pending (design-only for now)');
      }

      pages.push({
        id,
        path: rel,
        design_system: ds,
        reference: m.reference ?? null,
        route: m.route ?? null,
        tiers: m.tiers ?? [],
        ...(m.regions ? { regions: m.regions } : {}),   // region-split products only; others unchanged
        version: m.version,
        status: m.status,
        ticket: m.ticket ?? null,
        updated_at: m.updated_at ?? null,
      });
    }
  }
}

pages.sort((a, b) => a.id.localeCompare(b.id));

/* ------------------------------------------------- dangling capture pointers */
const refRoot = path.join(ROOT, 'reference');
const ids = new Set(pages.map((p) => p.id));
if (fs.existsSync(refRoot)) {
  for (const product of fs.readdirSync(refRoot)) {
    const pdir = path.join(refRoot, product);
    if (!fs.statSync(pdir).isDirectory()) continue;
    for (const d of fs.readdirSync(pdir)) {
      const cm = path.join(pdir, d, 'capture-meta.json');
      if (!fs.existsSync(cm)) continue;
      const { master_page } = rj(cm);
      if (master_page && !ids.has(master_page)) {
        err(`reference/${product}/${d}`, `master_page "${master_page}" is not a registered page`);
      }
    }
  }
}

/* ------------------------------------------------------------------- emit */
const out = {
  _note: 'GENERATED by scripts/build-registry.mjs from the per-page meta.json files — do not hand-edit. meta.json is the source of truth; this file is the index every agent reads first. On a merge conflict: rebase, then regenerate. Keep pages[] alphabetical by id.',
  schemaVersion: 2,
  products,
  pages,
};

const target = path.join(ROOT, 'registry.json');
const next = JSON.stringify(out, null, 2) + '\n';
const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
const drifted = current !== next;

for (const w of warns) console.log(`  note   ${w}`);
for (const e of errors) console.log(`  ERROR  ${e}`);

if (CHECK) {
  if (drifted) console.log('  ERROR  registry.json is out of sync with meta.json — run: npm run build:registry');
  console.log(`\n  ${pages.length} pages · ${errors.length} error(s) · ${warns.length} note(s)${drifted ? ' · registry drifted' : ''}`);
  process.exit(errors.length || drifted ? 1 : 0);
}

fs.writeFileSync(target, next);
console.log(`\n  registry.json written — ${pages.length} pages · ${errors.length} error(s) · ${warns.length} note(s)`);
process.exit(errors.length ? 1 : 0);
