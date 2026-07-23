#!/usr/bin/env node
/**
 * new-page.mjs — scaffold a new page folder from templates/page/.
 * Copies index.html + handoff.html + meta.json into
 *   products/master-design/<product>/design-<platform>/<page>/
 * fills meta.json, substitutes template placeholders, and prints the registry.json entry to add.
 *
 * Usage:  node scripts/new-page.mjs <product> <platform> <page>
 * Example: node scripts/new-page.mjs bidocean web dashboard
 *   (platform "web" -> folder "design-web")
 *
 * Note: pages that already exist in production are seeded by the design-capture-agent, not this script.
 */
import { readFile, writeFile, mkdir, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [product, platformArg, page] = process.argv.slice(2);

if (!product || !platformArg || !page) {
  console.error('Usage: node scripts/new-page.mjs <product> <platform> <page>');
  process.exit(1);
}
const kebab = (s) => /^[a-z0-9-]+$/.test(s);
const platform = platformArg.startsWith('design-') ? platformArg : `design-${platformArg}`;
for (const [label, v] of [['product', product], ['page', page], ['platform', platform]]) {
  if (!kebab(v)) { console.error(`Invalid ${label} "${v}" — lowercase kebab-case only.`); process.exit(1); }
}

const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
const prod = registry.products?.[product];
if (!prod) { console.error(`Product "${product}" is not in registry.json -> products.`); process.exit(1); }
const ds = prod.design_system;

const dest = path.join(root, 'products', 'master-design', product, platform, page);
if (existsSync(dest)) { console.error(`Page folder already exists: ${path.relative(root, dest)}`); process.exit(1); }
await mkdir(path.join(dest, 'assets'), { recursive: true });
await writeFile(path.join(dest, 'assets', '.gitkeep'), '');

const tpl = path.join(root, 'templates', 'page');

// index.html — substitute placeholders
let index = await readFile(path.join(tpl, 'index.html'), 'utf8');
index = index.replaceAll('{{PAGE}}', page).replaceAll('{{PRODUCT}}', product).replaceAll('{{DS}}', ds);
await writeFile(path.join(dest, 'index.html'), index);

// handoff.html — copy as-is; the agent fills the JSON island
await copyFile(path.join(tpl, 'handoff.html'), path.join(dest, 'handoff.html'));

// meta.json — fill the known fields
const meta = JSON.parse(await readFile(path.join(tpl, 'meta.json'), 'utf8'));
delete meta._note;
meta.product = product;
meta.platform = platform;
meta.page = page;
await writeFile(path.join(dest, 'meta.json'), JSON.stringify(meta, null, 2) + '\n');

const id = `${product}/${platform}/${page}`;
console.log(`Created ${path.relative(root, dest)}/  (index.html · handoff.html · meta.json · assets/)`);
console.log(`\nAdd this entry to registry.json -> pages[] (keep the array alphabetical by id):`);
console.log(JSON.stringify({
  id,
  path: `products/master-design/${product}/${platform}/${page}`,
  design_system: ds,
  tiers: [],
  version: '0.1.0',
  status: 'draft',
  ticket: ''
}, null, 2));
