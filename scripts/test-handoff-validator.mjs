// Exercises the design-manifest 3.1 validator that ships inside
// templates/page/handoff.html.
//
// The validator is NOT duplicated here. The carrier's renderer is extracted and run
// against a two-call DOM shim — it only ever touches document.getElementById and
// root.innerHTML — so these tests drive the real shipped code through its real entry
// point and assert on the banner it actually renders. That is what the spec asks for:
// each negative case breaks exactly one rule and the banner must name it.
//
// A validator that never fires is theatre, so the fixtures are the spec.
//
// Usage:  node scripts/test-handoff-validator.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CARRIER = path.join(ROOT, 'templates/page/handoff.html');
const html = fs.readFileSync(CARRIER, 'utf8');

/* ------------------------------------------------------- pull out the two pieces */

// The renderer is the last <script> with no type attribute.
const plain = [...html.matchAll(/<script(?![^>]*\btype=)[^>]*>([\s\S]*?)<\/script>/g)];
if (!plain.length) die('no renderer <script> found in templates/page/handoff.html');
const rendererSrc = plain[plain.length - 1][1];

// The island: first application/json script whose body parses. Comments in the file
// document the island's own tag, so match on the stripped text.
const noComments = html.replace(/<!--[\s\S]*?-->/g, '');
let BASE = null;
for (const m of noComments.matchAll(/<script[^>]*application\/json[^>]*>([\s\S]*?)<\/script>/g)) {
  try { BASE = JSON.parse(m[1]); break; } catch { /* prose, not the island */ }
}
if (!BASE) die('no parseable #design-manifest island found in templates/page/handoff.html');

function die(msg) { console.error(`  FAIL  ${msg}`); process.exit(1); }

/* ----------------------------------------------------------------- the DOM shim */

function render(islandText) {
  const root = { innerHTML: '' };
  const shim = {
    getElementById(id) {
      if (id === 'design-manifest') return islandText === null ? null : { textContent: islandText };
      if (id === 'root') return root;
      return null;
    }
  };
  // Passing `document` as a parameter shadows the global inside the IIFE.
  new Function('document', rendererSrc)(shim);
  return root.innerHTML;
}

const clone = (o) => JSON.parse(JSON.stringify(o));
const errOf = (h) => {
  const m = h.match(/<div class="err-banner">([\s\S]*?)<\/div>/);
  return m ? m[1].replace(/<[^>]+>/g, '') : null;
};
const warnOf = (h) => {
  const m = h.match(/<div class="warn-banner">([\s\S]*?)<\/div>/);
  return m ? m[1].replace(/<[^>]+>/g, '') : null;
};

/* ------------------------------------------------------------------- harness */

let pass = 0;
const failures = [];
const check = (name, ok, detail) => ok ? pass++ : failures.push({ name, detail });

// `mutate` breaks one rule; the rendered error banner must contain every string in `names`.
function negative(name, mutate, names) {
  const d = clone(BASE);
  mutate(d);
  const err = errOf(render(JSON.stringify(d)));
  if (!err) return check(name, false, 'no err-banner rendered — the rule does not fire');
  const hit = names.every((n) => err.includes(n));
  check(name, hit, hit ? '' : `banner did not name the rule.\n        wanted all of ${JSON.stringify(names)}\n        got:    ${err.trim()}`);
}

function positive(name, mutate) {
  const d = clone(BASE);
  if (mutate) mutate(d);
  const h = render(JSON.stringify(d));
  const err = errOf(h);
  check(name, !err && h.includes('class="sheet"'), err ? `unexpected error: ${err.trim()}` : 'no sheet rendered');
}

/* ------------------------------------------------------- the island as it ships */

positive('the carrier\'s own sample island renders clean');

/* ------------------------------------ every required top-level field, one by one */

const TOP = ['manifest_version', 'kind', 'page', 'version', 'status', 'ticket', 'contract_split',
  'resolve_from_ds', 'translation_rules', 'readiness', 'requirements', 'overview',
  'parts', 'token_delta', 'tier_locks', 'changelog', 'deviations', 'open'];

TOP.forEach((k, i) => {
  negative(`top ${String(i + 1).padStart(2, '0')}  missing ${k}`,
    (d) => { delete d[k]; },
    ['required field missing: ' + k]);
});

/* --------------------------------------------------------- every required part field */

const PART = ['id', 'callout', 'name', 'classification', 'component', 'change', 'spec',
  'states', 'copy', 'relationships', 'fe_mapping'];

PART.forEach((k, i) => {
  negative(`part ${String(i + 1).padStart(2, '0')}  missing parts[0].${k}`,
    (d) => { delete d.parts[0][k]; },
    ['required field missing: parts[0].' + k]);
});

/* --------------------------------------------------------------- shape and enum */

negative('page.id is required',
  (d) => { delete d.page.id; }, ['page.id and page.design_system are required']);

negative('page.tiers[] must be a non-empty array',
  (d) => { d.page.tiers = []; }, ['page.tiers[] is required', 'must match meta.json']);

negative('page.tiers[] rejects a runtime tier name',
  (d) => { d.page.tiers = ['core', 'grande']; }, ['grande', 'legal design tiers are lite | core']);

negative('readiness must be an object',
  (d) => { d.readiness = []; }, ['readiness must be an object']);

negative('requirements must be an array',
  (d) => { d.requirements = {}; }, ['requirements must be an array']);

negative('overview.map must be an array',
  (d) => { d.overview.map = 'nope'; }, ['overview.map must be an array']);

negative('overview.frames must be an array when present',
  (d) => { d.overview.frames = {}; }, ['overview.frames must be an array']);

negative('parts[] must be non-empty',
  (d) => { d.parts = []; }, ['parts[] must be a non-empty array']);

negative('token_delta must be an array',
  (d) => { d.token_delta = null; }, ['token_delta must be an array']);

negative('tier_locks must be an array',
  (d) => { d.tier_locks = null; }, ['tier_locks must be an array']);

negative('deviations must be an array',
  (d) => { d.deviations = null; }, ['deviations must be an array']);

negative('open must be an array',
  (d) => { d.open = null; }, ['open must be an array']);

negative('parts[0].classification must be in the enum',
  (d) => { d.parts[0].classification = 'CONFLICT'; },
  ['parts[0].classification must be one of', 'REUSE']);

negative('parts[0].spec must be an array',
  (d) => { d.parts[0].spec = {}; }, ['parts[0].spec must be an array']);

negative('parts[0].states must be an object',
  (d) => { d.parts[0].states = []; }, ['parts[0].states must be an object']);

negative('parts[0].copy must be an object',
  (d) => { d.parts[0].copy = []; }, ['parts[0].copy must be an object']);

negative('parts[0].relationships must be an object',
  (d) => { d.parts[0].relationships = []; }, ['parts[0].relationships must be an object']);

negative('parts[0].fe_mapping must be an object',
  (d) => { d.parts[0].fe_mapping = []; }, ['parts[0].fe_mapping must be an object']);

negative('parts[0].callout must be a number',
  (d) => { d.parts[0].callout = '1'; }, ['parts[0].callout must be a number']);

/* ------------------------------------------------------------- changelog rules */

negative('changelog[] must be non-empty',
  (d) => { d.changelog = []; },
  ['changelog[] must be a non-empty array', 'git history is not a substitute']);

negative('changelog[0].date is required',
  (d) => { delete d.changelog[0].date; }, ['required field missing: changelog[0].date']);

negative('changelog[0].changes must be an array',
  (d) => { d.changelog[0].changes = 'one thing'; }, ['changelog[0].changes must be an array']);

negative('changelog[0].version must match the manifest',
  (d) => { d.changelog[0].version = '9.9.9'; },
  ['changelog[0].version is 9.9.9', 'must match meta.json and registry.json']);

negative('changelog[0].ticket must match the manifest',
  (d) => { d.changelog[0].ticket = 'NLM-999'; },
  ['changelog[0].ticket is NLM-999', 'one changelog entry per ticket']);

/* ------------------------------------------------------------ deviations rules */

negative('a deviation without a follow_up is rejected',
  (d) => { d.deviations = [{ rule: 'no raw hex', reason: 'capture carries production CSS' }]; },
  ['required field missing: deviations[0].follow_up']);

negative('a deviation without a reason is rejected',
  (d) => { d.deviations = [{ rule: 'no raw hex', follow_up: 'tokenise later' }]; },
  ['required field missing: deviations[0].reason']);

/* ------------------------------------------------- the two agent_ready conditions */

negative('agent_ready cannot be true with an unfilled fe_mapping.target',
  (d) => { d.readiness.agent_ready = true; d.parts[0].fe_mapping.target = null; },
  ['readiness.agent_ready is true', 'fe_mapping.target is empty']);

negative('agent_ready cannot be true while an open item blocks',
  (d) => {
    d.readiness.agent_ready = true;
    d.parts.forEach((p) => { p.fe_mapping.target = p.fe_mapping.target || 'SomeComponent'; });
    d.open = [{ id: 'OPEN-9', label: 'undecided', owner: 'design', blocking: true }];
  },
  ['readiness.agent_ready is true', 'OPEN-9 is a blocking open item']);

/* -------------------------------------------------------------- parse failures */

(() => {
  const err = errOf(render('{ not json'));
  check('a malformed island reports invalid JSON, not a blank page',
    !!err && err.includes('not valid JSON'),
    err ? `got: ${err.trim()}` : 'no err-banner rendered');
})();

(() => {
  const err = errOf(render(null));
  check('a missing island is reported',
    !!err && err.includes('#design-manifest island is missing'),
    err ? `got: ${err.trim()}` : 'no err-banner rendered');
})();

/* ---------------------------------------------------------- the one soft rule */

(() => {
  const d = clone(BASE);
  d.manifest_version = '1.2';
  const h = render(JSON.stringify(d));
  check('a wrong manifest_version is SOFT — warns, still renders',
    !errOf(h) && (warnOf(h) || '').includes('1.2') && h.includes('class="sheet"'),
    `err=${errOf(h)} warn=${warnOf(h)}`);
})();

/* --------------------------------------------------------------- the seed case *
 * A page seeded from a production capture carries an EMPTY ticket by design      *
 * (Folder & Naming Standard §8), and changelog[0].ticket must match it. That     *
 * passes only because "" === "", so it is asserted rather than left to chance.   *
 * Without this the first seeded page would hit a red banner.                     */

positive('the seed case: an empty ticket on both the manifest and changelog[0]',
  (d) => { d.ticket = ''; d.changelog[0].ticket = ''; delete d.jira; });

negative('an empty manifest ticket still has to match changelog[0]',
  (d) => { d.ticket = ''; }, ['changelog[0].ticket is', 'one changelog entry per ticket']);

/* --------------------------------------------------- the multi-tier Gap is visual */

(() => {
  const d = clone(BASE);
  d.page.tiers = ['lite', 'core'];
  d.tier_locks = [];
  const h = render(JSON.stringify(d));
  check('a multi-tier page with no tier_locks renders a Gap, not an error',
    !errOf(h) && h.includes('class="gap"') && h.includes('documents no tier locks'),
    `err=${errOf(h)} gap=${h.includes('class="gap"')}`);
})();

(() => {
  const d = clone(BASE);
  d.page.tiers = ['core'];
  d.tier_locks = [];
  const h = render(JSON.stringify(d));
  check('a single-tier page with no tier_locks renders no Gap',
    !errOf(h) && !h.includes('class="gap"'),
    `err=${errOf(h)} gap=${h.includes('class="gap"')}`);
})();

/* ------------------------------- deviations, changelog and open are NOT rendered *
 * They stay required in the island and fully validated — the tests above prove that —
 * but a human reads them in the ticket comment the design-creation agent posts, not
 * on this page. Asserting their absence keeps that decision from silently reverting. */

(() => {
  const d = clone(BASE);
  d.deviations = [{ rule: 'no raw hex', reason: 'capture carries production CSS', follow_up: 'tokenise later' }];
  d.open = [{ id: 'OPEN-1', label: 'undecided', owner: 'design', blocking: false }];
  const h = render(JSON.stringify(d));
  const leaks = [
    ['a deviations section', /Documented deviations/],
    ['a change log section', /Change ?log</i],
    ['an open items section', /Open items/],
    ['the deviation reason', /capture carries production CSS/],
    ['the open item label', /undecided/],
    ['a deviations statline entry', /class="k">deviations</],
    ['an open statline entry', /class="k">open</]
  ].filter(([, re]) => re.test(h)).map(([what]) => what);
  check('deviations, change log and open items are not rendered on the page',
    leaks.length === 0, `the page still renders: ${leaks.join(', ')}`);
})();

(() => {
  // ...but the island still carries them, so the ticket comment has something to say.
  const d = clone(BASE);
  const h = render(JSON.stringify(d));
  check('the island still validates with all three keys present',
    !errOf(h) && 'deviations' in d && 'changelog' in d && 'open' in d,
    'the three keys must stay in the island as its single source of truth');
})();

/* ------------------------------------------------------------------- report */

const total = pass + failures.length;
console.log('\n  handoff validator — manifest 3.1 (kind: parts)');
console.log('  source: templates/page/handoff.html, driven through a DOM shim\n');

if (failures.length) {
  for (const f of failures) console.log(`  FAIL  ${f.name}\n        ${f.detail}\n`);
  console.log(`  ${pass}/${total} passed, ${failures.length} failed\n`);
  process.exit(1);
}
console.log(`  ${pass}/${total} passed — every rule fires, and the seed case does not.\n`);
