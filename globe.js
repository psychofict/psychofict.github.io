/* Two dotted globes, drawn on canvas 2D in an orthographic view. Land comes from Natural Earth's 1:110m land
   polygons (public domain), sampled on a 1 degree grid into a 360 x 180 bit mask (row 0 at 90 N, column 0 at 180 W).
   #globe (Journey): the route from Bulawayo to Seoul draws along the great circle as the section scrolls; the
   kilometre count and the bar follow it. It is pinned on desktop; on smaller screens it follows the section past.
   Under reduced motion it shows the whole route at once.
   #globe2 (Contact): a slow turn while on screen; paused off screen, under reduced motion and by the pause button. */
(function () {
  'use strict';
  var MASK = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v8/AOD//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+///D/////5//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAH/j/+//////8PAAAAgB0AAHgAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAOD//wP8//////8BAACAfx4AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAA4+I73//n///////8AAAAAfwAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAOAQACDwP4D///////8BAAAAPAQAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAADzAgPP5H8D//////38AAAAAAAAAAAAA4AEAAAD+DwAAAAAAAAAAAAAAAAAAAIC/g7PfBwAA/v////8AAAAAAAAAAADgBwAAwP//PwAA4B8AAAAAAAAAAAAAAAAMAAD8AgAA+P////8AAAAAAAAAAABwAAAA/P//AwAAAAAAAAAAAAAAAAAAAP8Ahvc5OwAA8P///38AAAAAAAAAAAAcAADg////34cHAAcAAAAAAAAAAAAAgN9/xzf8RwAA4P///z8AAAAAAAAAAAAPAB7g//////8fgB8AAAAAAQAAAAAAAO//B3f8/wsA4P///z8AAAAAAAAAAAAPAG////////8f2f8HAAAAAAD4HwAAAAD8H/D4/38A4P///xMAAAAAAPAHAAAAgN//////////////DwAAAAD+///h/4//H+/Bg/8BwP7//w8AAAAAwP8fAAAAj9///////////////88/AeD///////8DB8TPB/4AAP///wAAAAAA8P//AwDjf77/////////////////DwD////////////vh/kPwP//BwAAAAAA/P//H/P//5//////////////////34H8////////////Afw/gP//AQAAAAAA/v+fH////+///////////////////vD///////////9fAPwYgP8PAOA/AAAA/+N/8P//////////////////////QID4///////////Pw/0DAP8HAMAfAACA//F//v////////////////////8/AAP4///////////BBPAHAP4HAAAAAADg//z///////////////////////9/AID///////////8AQ8ABAPwBAAAAAAD8P/7///////////////////////9fAMD//////////z8AwA8AAPgBAAAAAAD+H/7/////////////////////Of8BAID///z//////z8AwD8AAMABAAAAAAD+P/z///////////////////9/wH8AAAD8MwD//////x8AwH8MAAAAAAAAAAD+P2D///////////////////95cAAAAACAAwD8/////38AwP8eAAAAAAAAgAGcH/D//////////////////wEAOAAAAADADgDA/////38AgP8/AAAAAAAAwANAH/T//////////////////wAAfgAAAAAwAAAA//////8PgP8/AAAAAAAAwAFwD/7/////////////////PwAAfwAAAAAGAAAA//////8/wP//AAAAAAAAwAOwA/7/////////////////DwCAPwAAAIAAAAAA/v//////8///BwAAAAAAOAcgcP//////////////////HwAAHwAAAAAAAACA+P//////4///DwAAAAAAOA74/////////////////////wUADwAAAAAAAAAA8P//////4///DwAAAAAAGD///////////////////////wUAAwAAAAAAAAAA8P//////7///FwAAAAAAAB///////////////////////wUAAgAAAAAAAAAA0P//////////DAAAAAAAgOH//////////////////////w0AAAAAAAAAAAAAYP////////8xLAAAAAAAAPz//////////////////////wwAAAAAAAAAAAAAAP7//////38HfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAAP3///////8HUAAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+XAAAAAAAAAPz///93/D/+////////////PwwAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj//f9j/g/+////////////HwAAAAAAAAAAAAAAAP////////8MAAAAAAAAAPj/+P8B/Mf/////////////DwQAAAAAAAAAAAAAAP///////z8AAAAAAAAAcPzH8/8A8I//////////////Bx4AAAAAAAAAAAAAAP///////x8AAAAAAAAA+H+Aw/8AwA/+//////////9/AA8AAAAAAAAAAAAAAP///////x8AAAAAAAAA+D8Aj//w4R/8//////////8/AAAAAAAAAAAAAAAAAP///////wMAAAAAAAAA+B8wuE/+/z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+A8wEMf//x/+/////////0cOAAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+A8AAI7//x/8/////////wMOAAEAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcABob//z/8/////////zccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AAQ2/////////////x8c8AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAQPx/AAAA/////////////w8Y/gEAAAAAAAAAAAAAAPD/////fwAAAAAAAAAA4P8/AAAA/////////////w+EGwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/AAwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BwaA/////////////x/AAAAAAAAAAAAAAAAAAID9////BwAAAAAAAAAA/P//D3+E/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P//f////////////////x8AAAAAAAAAAAAAAAAAAADy/x8GBgAAAAAAAAAA/P/////v/8///////////z8AAAAAAAAAAAAAAAAAAAD0/w8ABgAAAAAAAAAA/v////+//4///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////8f/x/+/////////x8AAAAAAAAAAAAAAAAAAACI/wcALAAAAAAAAADA//////8//z/g/////////w8AAAAAAAAAAAAAAAAAAACQ/wcACAAAAAAAAADg//////9//r+A/////////wcAAAAAAAAAAAAAAAAAAAAQ/wMAAAAAAAAAAADg//////9//n8cgP///////ycAAAAAAAAAAAAAAAAAAAAA/gMAAAAAAAAAAADw////////+P9/AP///////xEAAAAAAAAAAAAAAAAAAAAA/AMAHQAAAAAAAADw////////+P//APz/f///fxAAAAAAAAAAAAAAAAAAAAAA+AcAYAAAAAAAAAD4////////+f9/APz/B///BgAAAAAAAAAAAAAAAAAAAAAA/AccgAEAAAAAAADw////////8f9/AOD/B/5/AAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAADw////////4f8/AOD/Afw/BgAAAAAAAAAAAAAAAAAAAAAA8J8PAPwCAAAAAADw////////4/8fAOD/APw/AgAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APx/ADAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAAD4////////h/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAD4////////j/8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD8AAAAAAAAAAD4////////vwcAAIAPAMD/AcAAAAAAAAAAAAAAAAAAAAAAAADgAQAAAAAAAAD4////////fwAAAIAPAMD8AQABAAAAAAAAAAAAAAAAAAAAAADAAAgAAAAAAADw////////f2AAAAAPAID4AUACAAAAAAAAAAAAAAAAAAAAAADAAe9TAAAAAADg/////////34AAAAPAEBwAAgAAAAAAAAAAAAAAAAAAAAAAAAAE+9/AAAAAADA/////////38AAAAXAEAgAAQCAAAAAAAAAAAAAAAAAAAAAAAAz///AAAAAACA/////////z8AAAASAMAAAIACAAAAAAAAAAAAAAAAAAAAAAAAyP//AQAAAACA/////////z8AAAAwAIAAAEAHAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAAAA/v///////x8AAAAwAAADAAMBAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/A/+/////x8AAAAAAAAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wAAAAAAEAD8/////w8AAAAAADAGwAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEAAAAAAADA/////wcAAAAAAGAG4AEAAAAAAAAAAAAAAAAAAAAAAAAA4P///wEAAAAAAADA/////wMAAAAAAMAM+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAL/gMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg////fwAAAAAAAIAH/vMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wcAAAAAAADg////PwAAAAAAAAAP/gMAAQAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAO/DmAAwAAAAAAAAAAAAAAAAAAAAAA+P///38BAAAAAADA////HwAAAAAAAAA+/DkA8gAAAAAAAAAAAAAAAAAAAAAA8P////8fAAAAAACA////DwAAAAAAAAA8wChE/gcAAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAACA////BwAAAAAAAAA4AEAA8B8AAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAEAAxD8NAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAADAAQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//BwAAAAAAAACAHwAAwH8ABAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAAQFYEAMcAAAAAAAAAAAAAAAAAAAAA4P//////AAAAAAAA/v//DwAAAAAAAAAAAAgBAIABMAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//DwAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAgP////9/AAAAAAAA/P//DwAAAAAAAAAAAAAAAQQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAACAHwQAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA/v//HyAAAAAAAAAAAADADwwAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADsDxwAAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////DzgAAAAAAAAAAAD/DxwAAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAAD/Pz4AAAiAAAAAAAAAAAAAAAAAAOD///8fAAAAAAAA////Ax8AAAAAAAAAAMD//z4AAABAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA////AB8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD//38AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAPz///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIAAAAAAAAAAAAAAAAAAMD///8DAAAAAAAA/P//gA8AAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAA/P9/AA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA+P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAAP////8fAAAAAAAAAAAAAAAAAAAAAOD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A2P8HAAAAAAAAAAAAAAAAAAAAAPD/OwAAAAAAAAAAgAEAAAAAAAAAAAAAAAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8DAAACAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPj/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgAAAA4AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAALAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMABAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAIAfAAAAAAAeeADADwAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAPD/AADA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAgP///wH4//////////8DAAAAAAAAAAAAAAAAAAAAADAfAAAAAAAAAAAAAADw8////wP+////////////AwAAAAAAAAAAAAAAAAAAAHA/AAAAAAAAAAA8//P//////+D/////////////HwAAAAAAAAAAAAAAAAAAAP5+AAAAAAAA5v////////////D//////////////38AAAAAAAAAAAAAAAAAAAB+AAAAAACA/////////////////////////////38AAAAAAAAAYAYA4ON/OPh/AAAAAADw/////////////////////////////x8AAAAAAADwv/MXgP////8fAAAAAADw/////////////////////////////wMAAAAAAPz///////////8HAAAAAAD+/////////////////////////////wAAAAAAAPz//////////z8AAAAAAP///////////////////////////////wAAAADA/////////////wEAAAAA8P///////////////////////////////wAAAACH////////////PwAAAPgA/////////////////////////////////wcAAAAcgP//////////fwAAAP4BwP//////////////////////////////HwAAAAAAAP7//////////wf8wD8AwP//////////////////////////////DwAAAAAA/v////////////8HAAD4////////////////////////////////HwAAAAAA+P//////////////4f///////////////////////////////////wAAAAAA/P///////////////////////////////////////////////////x8A3x8AAP7///////////////////////////////////////////////////8/////f///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////';
  var W = 360, H = 180, RAD = Math.PI / 180;
  var raw = atob(MASK), bits = new Uint8Array(raw.length);
  for (var q = 0; q < raw.length; q++) bits[q] = raw.charCodeAt(q);
  // Bit for the 1 degree cell that holds (lat, lon): rows run from the north pole down, columns east from 180 W.
  function isLand(lat, lon) {
    var row = Math.max(0, Math.min(H - 1, (90 - lat) | 0));
    var col = (((lon + 540) % 360) | 0) % W;
    var bit = row * W + col;
    return (bits[bit >> 3] & (1 << (bit & 7))) !== 0;
  }
  // An even spread of points over the sphere (a Fibonacci lattice), each kept as [cos lat, sin lat, lon (rad), land].
  // Sea points are thinned to one in three.
  function buildDots(count, sea) {
    var out = [], golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < count; i++) {
      var y = 1 - 2 * (i + 0.5) / count, lat = Math.asin(y) / RAD;
      var lon = ((i * golden / RAD) % 360) - 180;
      var land = isLand(lat, lon);
      if (!land && !(sea && i % 3 === 0)) continue;
      out.push(Math.sqrt(1 - y * y), y, lon * RAD, land ? 1 : 0);
    }
    return new Float32Array(out);
  }
  function vec(lat, lon) { return [Math.cos(lat * RAD) * Math.cos(lon * RAD), Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD)]; }
  function latlon(v) { return [Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD, Math.atan2(v[1], v[0]) / RAD]; }
  function slerp(a, b, t) {
    var d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), w = Math.acos(d), s = Math.sin(w);
    if (s < 1e-6) return a.slice();
    var x = Math.sin((1 - t) * w) / s, y = Math.sin(t * w) / s;
    return [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y];
  }

  var root = document.documentElement;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var still = function () { return rm.matches || root.classList.contains('still'); };
  var col = {};
  function readColors() {
    var cs = getComputedStyle(root);
    col.ink = cs.getPropertyValue('--ink').trim() || '#0F1E8A';
    col.hi = cs.getPropertyValue('--hi').trim() || col.ink;
    col.paper = cs.getPropertyValue('--paper').trim() || '#ECEDEF';
  }
  readColors();

  function Globe(canvas, count, sea) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.dots = buildDots(count, sea);
    this.w = 1; this.h = 1; this.dpr = 1;
  }
  Globe.prototype.size = function () {
    var r = this.c.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, fine ? 1.5 : 1.25);
    this.w = Math.max(1, Math.round(r.width * this.dpr)); this.h = Math.max(1, Math.round(r.height * this.dpr));
    this.c.width = this.w; this.c.height = this.h;
  };
  // Project a [lat, lon] (deg) for a view centred on lat0, lon0: returns [x, y, z] with z > 0 on the near side.
  Globe.prototype.view = function (lat0, lon0) {
    this.s0 = Math.sin(lat0 * RAD); this.c0 = Math.cos(lat0 * RAD); this.l0 = lon0 * RAD;
    this.R = Math.min(this.w, this.h) * 0.46; this.cx = this.w / 2; this.cy = this.h / 2;
  };
  Globe.prototype.proj = function (cp, sp, l) {
    var dl = l - this.l0, cd = Math.cos(dl);
    return [this.cx + this.R * cp * Math.sin(dl), this.cy - this.R * (this.c0 * sp - this.s0 * cp * cd), this.s0 * sp + this.c0 * cp * cd];
  };
  Globe.prototype.base = function (alpha) {
    var g = this.x, d = this.dots, k = this.dpr;
    g.clearRect(0, 0, this.w, this.h);
    g.globalAlpha = 0.5 * alpha; g.strokeStyle = col.ink; g.lineWidth = k;
    g.beginPath(); g.arc(this.cx, this.cy, this.R, 0, Math.PI * 2); g.stroke();
    g.fillStyle = col.ink;
    for (var i = 0; i < d.length; i += 4) {
      var p = this.proj(d[i], d[i + 1], d[i + 2]);
      if (p[2] <= 0.02) continue;
      var land = d[i + 3] > 0.5;
      var s = (land ? 1.2 + 1.6 * p[2] : 0.9) * k;
      g.globalAlpha = alpha * (land ? 0.28 + 0.72 * p[2] : 0.16 * p[2]);
      g.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
    }
    g.globalAlpha = 1;
  };
  Globe.prototype.label = function (text, p, right) {
    var g = this.x, k = this.dpr;
    g.font = '500 ' + Math.round(10 * k) + 'px "Geist Mono", ui-monospace, monospace';
    var tw = g.measureText(text).width, pad = 5 * k, bh = 18 * k;
    var x = right ? p[0] + 10 * k : p[0] - 10 * k - tw - 2 * pad, y = p[1] - bh / 2;
    g.fillStyle = col.ink; g.fillRect(x, y, tw + 2 * pad, bh);
    g.fillStyle = col.paper; g.textBaseline = 'middle'; g.fillText(text, x + pad, p[1] + 0.5 * k);
  };

  // ---- Journey ----
  (function () {
    var canvas = document.getElementById('globe'), sec = document.getElementById('journey');
    if (!canvas || !sec || !canvas.getContext) return;
    var km = document.getElementById('jrKm'), bar = document.getElementById('jrBar');
    var total = +(km && km.getAttribute('data-km')) || 12074;
    var A = vec(-20.15, 28.58), B = vec(37.57, 126.98);
    var G = new Globe(canvas, 9000, true);
    var target = rm.matches ? 1 : 0, cur = target, raf = 0, visible = false, last = 0;
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    function draw() {
      var c = latlon(slerp(A, B, 0.12 + 0.76 * cur));
      G.view(c[0] + 6, c[1]);
      G.base(1);
      var g = G.x, k = G.dpr, n = 96, m = Math.max(1, Math.round(n * cur)), pts = [];
      for (var i = 0; i <= m; i++) {
        var ll = latlon(slerp(A, B, cur * i / m)), cp = Math.cos(ll[0] * RAD), sp = Math.sin(ll[0] * RAD);
        pts.push(G.proj(cp, sp, ll[1] * RAD));
      }
      g.strokeStyle = col.hi; g.lineWidth = 2.2 * k; g.lineJoin = 'round'; g.lineCap = 'round';
      // The route as runs of points on the near side; a run breaks where the arc passes behind the globe.
      var runs = [[]];
      pts.forEach(function (pt) {
        if (pt[2] > 0) runs[runs.length - 1].push(pt);
        else if (runs[runs.length - 1].length) runs.push([]);
      });
      runs.forEach(function (run) {
        if (run.length < 2) return;
        g.beginPath(); g.moveTo(run[0][0], run[0][1]);
        for (var r = 1; r < run.length; r++) g.lineTo(run[r][0], run[r][1]);
        g.stroke();
      });
      var a = latlon(A), b = latlon(B);
      var pa = G.proj(Math.cos(a[0] * RAD), Math.sin(a[0] * RAD), a[1] * RAD);
      var pb = G.proj(Math.cos(b[0] * RAD), Math.sin(b[0] * RAD), b[1] * RAD);
      g.fillStyle = col.hi;
      if (pa[2] > 0) { g.beginPath(); g.arc(pa[0], pa[1], 4 * k, 0, Math.PI * 2); g.fill(); G.label('BULAWAYO', pa, false); }
      var head = pts[pts.length - 1];
      if (head[2] > 0 && cur > 0.01 && cur < 0.99) {
        g.fillStyle = col.hi; g.beginPath(); g.arc(head[0], head[1], 4.5 * k, 0, Math.PI * 2); g.fill();
        g.strokeStyle = col.hi; g.lineWidth = k; g.beginPath(); g.arc(head[0], head[1], 10 * k, 0, Math.PI * 2); g.stroke();
      }
      if (pb[2] > 0) {
        g.fillStyle = cur > 0.99 ? col.hi : col.ink;
        g.beginPath(); g.arc(pb[0], pb[1], 4 * k, 0, Math.PI * 2); g.fill();
        if (cur > 0.6) G.label('SEOUL', pb, true);
      }
      if (km) km.textContent = fmt(Math.round(total * cur));
      if (bar) bar.style.transform = 'scaleX(' + cur.toFixed(4) + ')';
    }
    function measureTarget() {
      if (rm.matches) return 1;
      var r = sec.getBoundingClientRect(), vh = window.innerHeight;
      var pinned = sec.offsetHeight > vh * 1.5;
      var t = pinned ? -r.top / Math.max(1, r.height - vh) : (vh * 0.85 - r.top) / Math.max(1, r.height * 0.8);
      return Math.max(0, Math.min(1, t * 1.08));
    }
    function step(now) {
      raf = 0;
      var dt = last ? Math.min(64, now - last) : 16; last = now;
      cur += (target - cur) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - cur) < 0.0005) cur = target;
      draw();
      if (cur !== target && visible) raf = requestAnimationFrame(step); else last = 0;
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(step); }
    function onScroll() { if (!visible) return; target = measureTarget(); kick(); }
    G.size(); target = cur = measureTarget(); draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) onScroll(); }, { rootMargin: '10% 0px' }).observe(sec);
    if ('ResizeObserver' in window) new ResizeObserver(function () { G.size(); draw(); }).observe(canvas);
    new MutationObserver(function () { readColors(); draw(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if (rm.addEventListener) rm.addEventListener('change', function () { target = cur = measureTarget(); draw(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  })();

  // ---- Contact: a slow turn ----
  (function () {
    var canvas = document.getElementById('globe2');
    if (!canvas || !canvas.getContext) return;
    var G = new Globe(canvas, 5200, false);
    var lon = 126.98 - 40, raf = 0, visible = false, last = 0, frame = 0;
    function draw() { G.view(24, lon); G.base(1); }
    function step(now) {
      raf = 0;
      if (!visible || still()) { last = 0; return; }
      var dt = last ? Math.min(64, now - last) : 16; last = now;
      lon += dt * 0.004;
      frame++;
      if (fine || frame % 2 === 0) draw();
      raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf && visible && !still()) raf = requestAnimationFrame(step); }
    G.size(); draw();
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; kick(); }).observe(canvas);
    if ('ResizeObserver' in window) new ResizeObserver(function () { G.size(); draw(); }).observe(canvas);
    new MutationObserver(function () { readColors(); draw(); kick(); }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  })();
})();
