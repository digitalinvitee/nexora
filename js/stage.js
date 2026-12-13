/* The NEXORA stage: a field of points that drifts like a night sky and, when the guest opens the
   invitation, gathers into the NEXORA "N". Before that only a sparse sky shows; the points of the N are
   hidden until the opening star bursts and throws them out. As the guest scrolls away the letter dissolves
   back into dust. Canvas 2D, no libraries. Stage.init(canvas), Stage.form(instant, x, y), Stage.scroll(p 0..1) */
window.Stage = (function () {
  'use strict';

  var POLY = [[0, 120], [0, 0], [25, 0], [75, 76], [75, 0], [100, 0], [100, 120], [75, 120], [25, 44], [25, 120]];
  var cv, g, W = 0, H = 0, dpr = 1;
  var pts = [], mode = 'drift', formedAt = 0, startAt = 0, spread = 0, raf = 0, running = false;
  var px = -1e4, py = -1e4, still = false;
  var box = { x: 0, y: 0, s: 1 };

  function inside(x, y) {
    var c = false;
    for (var i = 0, j = POLY.length - 1; i < POLY.length; j = i++) {
      var xi = POLY[i][0], yi = POLY[i][1], xj = POLY[j][0], yj = POLY[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function measure() {
    W = cv.clientWidth; H = cv.clientHeight;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var wide = W >= 900, nh, nw;
    if (wide) { nh = Math.min(H * .66, 620); nw = nh / 1.2; box.x = W * .58 + (W * .42 - nw) / 2 - W * .02; box.y = (H - nh) / 2 + 10; }
    else { nw = Math.min(W * .68, (H * .4) / 1.2, 420); nh = nw * 1.2; box.x = (W - nw) / 2; box.y = Math.max(78, H * .1); }
    box.s = nw / 100;
  }

  function targets() {
    var wide = W >= 900;
    var cols = wide ? 50 : 34;
    var step = 100 / cols, out = [];
    for (var y = step / 2; y < 120; y += step) {
      for (var x = step / 2; x < 100; x += step) {
        if (inside(x, y)) out.push([box.x + (x + rnd(-.18, .18) * step) * box.s, box.y + (y + rnd(-.18, .18) * step) * box.s]);
      }
    }
    return out;
  }

  function build() {
    var tg = targets();
    var extra = Math.round(tg.length * .35);
    var old = pts;
    pts = [];
    for (var i = 0; i < tg.length + extra; i++) {
      var o = old[i];
      var p = {
        x: o ? o.x : rnd(0, W), y: o ? o.y : rnd(0, H),
        vx: rnd(-.12, .12), vy: rnd(-.12, .12),
        tx: i < tg.length ? tg[i][0] : null, ty: i < tg.length ? tg[i][1] : null,
        r: rnd(.7, 1.6), ph: rnd(0, 6.28), sp: rnd(.6, 1.6),
        dx: rnd(-1, 1), dy: rnd(-1.4, .2), delay: 0
      };
      if (p.tx !== null) {
        // gather along the diagonal: the stroke of the N fills first, then the stems
        var nx = (p.tx - box.x) / box.s, ny = (p.ty - box.y) / box.s;
        p.delay = Math.abs(nx - 50) * 9 + Math.abs(ny - 60) * 4 + rnd(0, 260);
      }
      pts.push(p);
    }
  }

  function draw(now) {
    raf = 0;
    g.clearRect(0, 0, W, H);
    var t = now / 1000;
    var since = mode === 'drift' ? 0 : now - startAt;
    var sweep = mode === 'live' ? ((now - formedAt) / 1400) : -1;
    var sweepX = box.x - 60 + sweep * (100 * box.s + 120);
    var fade = 1 - spread * .75;

    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var a;
      if (mode === 'drift' && p.tx !== null) continue;
      if (mode === 'drift' || p.tx === null) {
        p.x += p.vx + Math.sin(t * .3 + p.ph) * .05;
        p.y += p.vy;
        if (p.x < -4) p.x = W + 4; else if (p.x > W + 4) p.x = -4;
        if (p.y < -4) p.y = H + 4; else if (p.y > H + 4) p.y = -4;
        a = .18 + .32 * (.5 + .5 * Math.sin(t * p.sp + p.ph));
        if (mode !== 'drift') a *= .55;
      } else {
        var go = since > p.delay;
        if (go) {
          var tx = p.tx + Math.sin(t * .9 + p.ph) * 1.1 + p.dx * spread * W * .45;
          var ty = p.ty + Math.cos(t * .8 + p.ph) * 1.1 + p.dy * spread * H * .6;
          var ddx = p.x - px, ddy = p.y - py, d2 = ddx * ddx + ddy * ddy;
          if (d2 < 7000) { var f = (1 - d2 / 7000) * 2.2; var d = Math.sqrt(d2) || 1; p.vx += ddx / d * f; p.vy += ddy / d * f; }
          p.vx += (tx - p.x) * .045; p.vy += (ty - p.y) * .045;
          p.vx *= .82; p.vy *= .82;
        } else {
          p.vx *= .99; p.vy *= .99;
        }
        p.x += p.vx; p.y += p.vy;
        a = go ? (.72 + .28 * (.5 + .5 * Math.sin(t * p.sp * 1.4 + p.ph))) : .35;
        if (sweep >= 0 && sweep <= 1.2) { var k = 1 - Math.min(1, Math.abs(p.x - sweepX) / 50); a = Math.min(1, a + k * .9); }
        a *= fade;
      }
      g.globalAlpha = a;
      g.fillStyle = '#EEF0F3';
      var r = p.r * (mode === 'drift' || p.tx === null ? 1 : 1.75);
      g.fillRect(p.x - r / 2, p.y - r / 2, r, r);
    }
    g.globalAlpha = 1;
    if (running) raf = requestAnimationFrame(draw);
  }

  function play() { if (!running && !still) { running = true; raf = requestAnimationFrame(draw); } }
  function pause() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

  function init(canvas, calm) {
    cv = canvas; g = cv.getContext('2d'); still = !!calm;
    measure(); build();
    var tm;
    addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(function () { measure(); build(); if (still) drawOnce(); }, 120); });
    var host = cv.parentElement;
    host.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
    host.addEventListener('pointerleave', function () { px = py = -1e4; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { if (en[0].isIntersecting) play(); else pause(); }).observe(cv);
    }
    if (still) drawOnce(); else play();
  }

  function drawOnce() {
    pts.forEach(function (p) { if (p.tx !== null) { p.x = p.tx; p.y = p.ty; } });
    running = false; draw(performance.now());
  }

  function form(instant, ox, oy) {
    mode = 'live';
    startAt = performance.now();
    formedAt = startAt + 1500;
    // the burst: every point of the letter leaves the star at once, flies out and is then drawn to its place
    if (!instant && !still && typeof ox === 'number') {
      pts.forEach(function (p) {
        if (p.tx === null) return;
        var ang = rnd(0, 6.283), sp = rnd(1.5, 10);
        p.x = ox + rnd(-2, 2); p.y = oy + rnd(-2, 2);
        p.vx = Math.cos(ang) * sp; p.vy = Math.sin(ang) * sp;
        p.delay = 260 + p.delay * .55;
      });
      formedAt = startAt + 1900;
    }
    if (instant || still) { pts.forEach(function (p) { if (p.tx !== null) { p.x = p.tx; p.y = p.ty; p.delay = 0; } }); formedAt = startAt; if (still) drawOnce(); }
  }

  function scroll(p) {
    var s = Math.max(0, Math.min(1, p));
    spread = s * s;
  }

  return { init: init, form: form, scroll: scroll };
})();
