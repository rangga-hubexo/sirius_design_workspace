// Loads this design system into the page. In a consuming project, point
// base at the bound DS folder relative to this file (e.g. '_ds/<folder>' at
// the project root, '../_ds/<folder>' one level down) — one line to edit.
(() => {
  // Idempotent: a host that re-injects this script on every render must not
  // append another copy of the stylesheet set each time.
  if (window.__byggfaktaDsBaseLoaded) return;
  window.__byggfaktaDsBaseLoaded = true;
  const base = '.';
  for (const p of ["tokens/typography.css","tokens/colors.css","tokens/charts.css","tokens/spacing.css","tokens/shapes.css","tokens/elevation.css","tokens/base.css","styles.css"]) {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.onerror = () => console.error('ds-base.js: failed to load ' + s.src + ' — if this is a consuming project, point the base line in ds-base.js at the bound _ds/<folder> tree relative to this page (e.g. _ds/<folder> at the project root, ../_ds/<folder> one level down); in a fresh design system this can just mean the bundle is not compiled yet');
  document.head.appendChild(s);
})();
