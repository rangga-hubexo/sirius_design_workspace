const injected = new Set();
export function injectCSS(id, css) {
  if (injected.has(id)) return;
  injected.add(id);
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const el = document.createElement('style');
  el.id = id;
  el.textContent = css;
  document.head.appendChild(el);
}
export function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}
