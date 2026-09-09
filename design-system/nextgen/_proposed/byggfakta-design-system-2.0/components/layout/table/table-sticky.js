/* Imperative half of Table — the mirrored sticky header ("ghost"), the sticky
   column's width and the scroll-edge fades. Everything is native
   position:sticky; nothing is translated on scroll, so nothing jitters.
   Lowercase exports only: this is a helper, not a component. */

const GRADIENT_SEL = '[data-header-gradient],[data-protection-gradient]';
const FOCUSABLE = 'a,button,input,select,textarea,[tabindex]';
const isSticky = (n) => { const p = getComputedStyle(n).position; return p === 'sticky' || p === 'fixed'; };
const bottomOf = (n) => Math.max(0, n.getBoundingClientRect().bottom);
const setVar = (el, k, v) => { if (el.style.getPropertyValue(k) !== v) el.style.setProperty(k, v); };

function scrollParent(el) {
  let p = el.parentElement;
  while (p && p !== document.body && p !== document.documentElement) {
    if (/(auto|scroll|overlay)/.test(getComputedStyle(p).overflowY)) return p;
    p = p.parentElement;
  }
  return null;
}

/* The offset the pinned header sits under: the nearest preceding-or-ancestor
   sticky element, else any sticky <header> / [data-sticky-header], else 0.
   Inside an element scroll region the ghost pins to that region's top. The
   element is re-detected once a second; its bottom edge (the app header
   hides on scroll-down) is re-measured on every call. */
export function detectStickyTop(wrap, st) {
  const now = Date.now();
  if (st.detectedAt === undefined || now - st.detectedAt > 1000 || (st.stickyEl && !st.stickyEl.isConnected)) {
    st.detectedAt = now;
    st.scrollEl = scrollParent(wrap);
    st.stickyEl = null;
    if (!st.scrollEl) {
      let el = wrap;
      outer: while (el && el !== document.body) {
        for (let sib = el.previousElementSibling; sib; sib = sib.previousElementSibling) if (isSticky(sib)) { st.stickyEl = sib; break outer; }
        el = el.parentElement;
        if (el && el !== document.body && isSticky(el)) { st.stickyEl = el; break; }
      }
      if (!st.stickyEl) st.stickyEl = Array.from(document.querySelectorAll('header,[data-sticky-header]')).find(isSticky) || null;
    }
  }
  if (st.scrollEl) return 0;
  return st.stickyEl ? bottomOf(st.stickyEl) : 0;
}

export function updateFades(els) {
  const { wrap, container } = els;
  if (!wrap || !container) return;
  const L = container.scrollLeft > 2 ? 'true' : 'false';
  const R = container.scrollLeft + container.clientWidth < container.scrollWidth - 2 ? 'true' : 'false';
  if (wrap.dataset.fadeL !== L) wrap.dataset.fadeL = L;
  if (wrap.dataset.fadeR !== R) wrap.dataset.fadeR = R;
}

/* Ghost background turns --background only while pinned, so at rest it never
   paints over whatever sits above the table. The page's header protection
   gradient is hidden for the same reason. */
export function updatePinned(els, st, top) {
  const { ghost } = els;
  if (!ghost) return;
  const base = st.scrollEl ? st.scrollEl.getBoundingClientRect().top : 0;
  const pinned = ghost.getBoundingClientRect().top <= base + top + 0.5;
  const P = pinned ? 'true' : 'false';
  if (ghost.dataset.pinned !== P) {
    ghost.dataset.pinned = P;
    if (!st.scrollEl) document.querySelectorAll(GRADIENT_SEL).forEach((n) => { n.style.visibility = pinned ? 'hidden' : ''; });
  }
}

export function syncTable(els, opts, st) {
  const { wrap, ghost, container, table } = els;
  if (!wrap || !container || !table) return;
  const thead = table.tHead;
  const H = thead ? thead.getBoundingClientRect().height : 0;
  setVar(wrap, '--hbx-table-head-h', H + 'px');
  setVar(wrap, '--hbx-table-gap', (ghost ? opts.gap : 0) + 'px');
  let stickyW = 0;
  if (opts.stickyFirstColumn) {
    const row = (thead && thead.rows[0]) || (table.tBodies[0] && table.tBodies[0].rows[0]);
    const n = opts.selectable ? 2 : 1;
    for (let i = 0; row && i < n && row.cells[i]; i++) stickyW += row.cells[i].getBoundingClientRect().width;
  }
  setVar(wrap, '--hbx-sticky-w', Math.round(stickyW) + 'px');
  updateFades(els);
  if (!ghost) return;
  const gt = ghost.firstElementChild;
  if (!thead || !gt) return;
  const html = thead.outerHTML;
  if (st.lastHead !== html || !gt.tHead) {
    gt.innerHTML = html;
    st.lastHead = html;
    gt.querySelectorAll(FOCUSABLE).forEach((n) => n.setAttribute('tabindex', '-1'));
    gt.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  }
  const rr = thead.rows, gr = gt.tHead.rows;
  for (let r = 0; r < rr.length && r < gr.length; r++) {
    const rc = rr[r].cells, gc = gr[r].cells;
    for (let c = 0; c < rc.length && c < gc.length; c++) {
      const w = rc[c].getBoundingClientRect().width + 'px', s = gc[c].style;
      if (s.width !== w) { s.width = w; s.minWidth = w; s.maxWidth = w; }
    }
  }
  const tw = table.getBoundingClientRect().width + 'px';
  if (gt.style.width !== tw) gt.style.width = tw;
  if (ghost.scrollLeft !== container.scrollLeft) ghost.scrollLeft = container.scrollLeft;
  const top = opts.stickyTop != null ? opts.stickyTop : detectStickyTop(wrap, st);
  const t = top + 'px';
  if (ghost.style.top !== t) ghost.style.top = t;
  updatePinned(els, st, top);
}

/* A click on the ghost lands on the same-index real header cell — its sort
   button or select-all checkbox — so the pinned header behaves like the real one. */
export function forwardGhostClick(e, els) {
  const cell = e.target.closest('th,td');
  const thead = els.table && els.table.tHead;
  if (!cell || !thead) return;
  const row = cell.parentElement;
  const r = Array.prototype.indexOf.call(row.parentElement.children, row);
  const real = thead.rows[r] && thead.rows[r].cells[cell.cellIndex];
  if (!real) return;
  (real.querySelector('button,input,a') || real).click();
}

export function attachTableSync(els, getOpts, st) {
  const full = () => syncTable(els, getOpts(), st);
  const onHScroll = () => { if (els.ghost) els.ghost.scrollLeft = els.container.scrollLeft; updateFades(els); };
  const onScroll = () => {
    if (!els.ghost || !els.wrap) return;
    const opts = getOpts();
    const top = opts.stickyTop != null ? opts.stickyTop : detectStickyTop(els.wrap, st);
    const t = top + 'px';
    if (els.ghost.style.top !== t) els.ghost.style.top = t;
    updatePinned(els, st, top);
  };
  const onClick = (e) => forwardGhostClick(e, els);
  const container = els.container, ghost = els.ghost;
  if (container) container.addEventListener('scroll', onHScroll, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true, capture: true });
  window.addEventListener('resize', full);
  if (ghost) ghost.addEventListener('click', onClick);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(full) : null;
  if (ro) { if (els.table) ro.observe(els.table); if (container) ro.observe(container); }
  const tick = setInterval(full, 300);
  return () => {
    if (container) container.removeEventListener('scroll', onHScroll);
    window.removeEventListener('scroll', onScroll, { capture: true });
    window.removeEventListener('resize', full);
    if (ghost) ghost.removeEventListener('click', onClick);
    if (ro) ro.disconnect();
    clearInterval(tick);
    document.querySelectorAll(GRADIENT_SEL).forEach((n) => { n.style.visibility = ''; });
  };
}
