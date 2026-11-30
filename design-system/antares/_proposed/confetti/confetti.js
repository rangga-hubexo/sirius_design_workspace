/*
 * confetti — PROPOSED antares component (NET-NEW, not governed). See spec.md beside this file.
 *
 * A dependency-free port of react-confetti-explosion@3.0.3 (dist/index.esm.js), the library
 * apps/onebid renders. The particle maths below is the library's, line for line; only React and
 * the portal are gone. Do not "improve" the motion here — change it upstream, then re-port.
 *
 * Usage in a prototype (inline this file's contents in a <script>, pages are self-contained):
 *   antaresConfetti.burst(buttonEl, 'won');            // OneBid Won folder, small button
 *   antaresConfetti.burst(buttonEl, 'won-large');      // same, size="large" button
 *   antaresConfetti.burst(iconEl, 'new-view');         // "new view" tooltip
 *   antaresConfetti.burst(el, { particleCount: 30 });  // explicit props, library names
 */
(function (root) {
  'use strict';

  // The library's default palette. OneBid passes no `colors`, so these are the production values.
  var COLORS = ['#FFC700', '#FF0000', '#2E3191', '#41BBC7'];

  // Library defaults (used when a prop is omitted).
  var DEFAULTS = { particleCount: 100, duration: 2200, particleSize: 12, force: 0.5, height: '120vh', width: 1000, zIndex: null, colors: COLORS, lifetime: null };

  // The settings OneBid ships. `lifetime` is how long the app keeps the component mounted;
  // where it is shorter than `duration` production cuts the burst off early, and so do we.
  var PRESETS = {
    'won':       { particleCount: 30, particleSize: 2, width: 100, height: 80, force: 1,   duration: 2000, zIndex: 1300, lifetime: 1500 },
    'won-large': { particleCount: 30, particleSize: 4, width: 100, height: 80, force: 1,   duration: 2000, zIndex: 1300, lifetime: 1500 },
    'new-view':  { particleCount: 50, particleSize: 3, width: 80,  height: 80, force: 1.5, duration: 2200, zIndex: 1300, lifetime: 2000 }
  };

  var ROTATION_Z = [0, 0, 1];
  var ROTATIONS = [[1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 0, 0], [0, 1, 0], ROTATION_Z];

  function mapRange(v, inMin, inMax, outMin, outMax) { return (v - inMin) * (outMax - outMin) / (inMax - inMin) + outMin; }
  function rotate(deg, by) { var r = deg + by; return r > 360 ? r - 360 : r; }
  function coinFlip() { return Math.random() > 0.5; }
  function round(n, places) { var p = Math.pow(10, places === undefined ? 2 : places); return Math.round(n * p) / p; }

  function particleCss(screen, p, i, o) {
    var rotationMs = Math.round(Math.random() * 600 + 200);
    var rotationIdx = Math.round(Math.random() * (ROTATIONS.length - 1));
    var ms = o.duration - Math.round(Math.random() * 1000);
    var crazy = Math.random() < 0.1;
    var circle = ROTATIONS[rotationIdx] !== ROTATION_Z && coinFlip();
    var x1 = crazy ? round(Math.random() * 0.25, 2) : 0;
    var x4 = round(Math.abs(mapRange(Math.abs(rotate(p.degree, 90) - 180), 0, 180, -1, 1)), 4);
    var y1 = round(Math.random() * 0.5, 4);
    var y2 = round(Math.random() * o.force * (coinFlip() ? 1 : -1), 4);
    var y4 = round(Math.max(mapRange(Math.abs(p.degree - 180), 0, 180, o.force, -o.force), 0), 4);
    var sel = '.' + screen + ' .confetti-particle-' + i;
    return sel + '{animation:' + screen + '-x-' + i + ' ' + ms + 'ms forwards cubic-bezier(' + x1 + ',' + (-x1) + ',' + x1 + ',' + x4 + ')}' +
      sel + '>div{width:' + (circle ? o.particleSize : Math.round(Math.random() * 4) + o.particleSize / 2) + 'px;' +
      'height:' + (circle ? o.particleSize : Math.round(Math.random() * 2) + o.particleSize) + 'px;' +
      'animation:' + screen + '-y ' + ms + 'ms forwards cubic-bezier(' + y1 + ',' + y2 + ',0.5,' + y4 + ')}' +
      sel + '>div::after{background-color:' + p.color + ';animation:' + screen + '-r-' + rotationIdx + ' ' + rotationMs + 'ms infinite linear;' +
      (circle ? 'border-radius:50%;' : '') + '}';
  }

  function sheet(screen, particles, o) {
    var h = typeof o.height === 'string' ? o.height : o.height + 'px';
    var css = '.' + screen + '{position:fixed;top:0;left:0;right:0;bottom:0;overflow:hidden;pointer-events:none}' +
      '.' + screen + ' [class*="confetti-particle"]>div{position:absolute;left:0;top:0}' +
      '.' + screen + ' [class*="confetti-particle"]>div::after{content:"";display:block;width:100%;height:100%}';
    ROTATIONS.forEach(function (r, i) {
      css += '@keyframes ' + screen + '-r-' + i + '{50%{transform:rotate3d(' + r.map(function (n) { return n / 2; }).join() + ',180deg)}' +
        '100%{transform:rotate3d(' + r.join() + ',360deg)}}';
    });
    css += '@keyframes ' + screen + '-y{to{transform:translateY(' + h + ')}}';
    particles.forEach(function (p, i) {
      var x = mapRange(Math.abs(rotate(p.degree, 90) - 180), 0, 180, -o.width / 2, o.width / 2);
      css += '@keyframes ' + screen + '-x-' + i + '{to{transform:translateX(' + x + 'px)}}' + particleCss(screen, p, i, o);
    });
    return css;
  }

  /**
   * Fire one burst. The origin is the top-centre of `anchor`, which is where both OneBid call
   * sites put it. Returns a function that removes the burst early.
   */
  function burst(anchor, preset) {
    var given = typeof preset === 'string' ? PRESETS[preset] : preset;
    if (typeof preset === 'string' && !given) throw new Error('antaresConfetti: unknown preset "' + preset + '"');
    var o = {}, k;
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in (given || {})) o[k] = given[k];

    var particles = [];
    for (var i = 0; i < o.particleCount; i++) particles.push({ color: o.colors[i % o.colors.length], degree: (360 / o.particleCount) * i });

    var screen = 'confetti-' + Math.random().toString(36).substring(2, 8) + '-screen';
    var rect = anchor.getBoundingClientRect();

    var style = document.createElement('style');
    style.textContent = sheet(screen, particles, o);

    var layer = document.createElement('div');
    layer.className = screen;
    layer.setAttribute('data-slot', 'confetti-explosion-screen');
    layer.setAttribute('aria-hidden', 'true');
    if (o.zIndex) layer.style.zIndex = o.zIndex;
    var origin = document.createElement('div');
    origin.style.cssText = 'position:absolute;top:' + rect.top + 'px;left:' + (rect.left + rect.width / 2) + 'px';
    particles.forEach(function (p, i) {
      var outer = document.createElement('div');
      outer.className = 'confetti-particle-' + i;
      outer.appendChild(document.createElement('div'));
      origin.appendChild(outer);
    });
    layer.appendChild(origin);

    document.head.appendChild(style);
    document.body.appendChild(layer);

    var done = false;
    function remove() { if (done) return; done = true; clearTimeout(timer); style.remove(); layer.remove(); }
    var timer = setTimeout(remove, o.lifetime || o.duration);
    return remove;
  }

  root.antaresConfetti = { burst: burst, presets: PRESETS, colors: COLORS };
})(window);
