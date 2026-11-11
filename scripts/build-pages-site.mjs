#!/usr/bin/env node
// Stage design-system/ into an output folder for GitHub Pages and generate its landing page.
// Usage: node scripts/build-pages-site.mjs [outDir=_site]
// The landing page is built from each design-system/<ds>/ds.json, so it never needs hand-editing.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'design-system');
const out = path.resolve(root, process.argv[2] ?? '_site');

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
fs.writeFileSync(path.join(out, '.nojekyll'), '');

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const systems = fs.readdirSync(src, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('_'))
  .map((d) => {
    const dir = path.join(src, d.name);
    let ds = {};
    try { ds = JSON.parse(fs.readFileSync(path.join(dir, 'ds.json'), 'utf8')); } catch { /* no manifest: list by folder name */ }
    return {
      id: d.name,
      name: ds.displayName ?? d.name,
      gallery: fs.existsSync(path.join(dir, 'components', 'index.html')),
      tokens: fs.existsSync(path.join(dir, 'build', 'tokens.css')),
      designMd: fs.existsSync(path.join(dir, 'DESIGN.md')),
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const rows = systems.map((s) => {
  const links = [
    s.gallery && `<a href="${s.id}/components/">Component gallery</a>`,
    s.tokens && `<a href="${s.id}/build/tokens.css">tokens.css</a>`,
    s.designMd && `<a href="${s.id}/DESIGN.md">DESIGN.md</a>`,
  ].filter(Boolean).join(' · ');
  return `<li><strong>${esc(s.id)}</strong><span>${esc(s.name)}</span><div>${links}</div></li>`;
}).join('\n');

fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sirius Design Systems</title>
<style>
  :root { --bg:#fff; --fg:#1a1a1a; --muted:#666; --line:#e3e3e3; --link:#0b57d0; }
  @media (prefers-color-scheme: dark) { :root { --bg:#161616; --fg:#eee; --muted:#9a9a9a; --line:#333; --link:#8ab4f8; } }
  body { margin:0; background:var(--bg); color:var(--fg); font:16px/1.5 system-ui, sans-serif; }
  main { max-width:720px; margin:0 auto; padding:48px 16px; }
  ul { list-style:none; padding:0; }
  li { border-top:1px solid var(--line); padding:16px 0; }
  li span { display:block; color:var(--muted); }
  li div { margin-top:6px; }
  a { color:var(--link); }
</style>
</head>
<body>
<main>
<h1>Sirius Design Systems</h1>
<ul>
${rows}
</ul>
</main>
</body>
</html>
`);

console.log(`Staged ${systems.length} design systems into ${path.relative(root, out) || '.'}`);
