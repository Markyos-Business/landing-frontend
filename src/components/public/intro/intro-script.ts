/*
 * The site's opening and route logo transition, as plain JavaScript.
 *
 * Runs synchronously right after `#mk-intro` so the homepage never flashes
 * before the logo on initial load, and exposes `window.__mkPlayIntro("route")`
 * so client-side navigation plays a fast, smooth 60fps version of the exact
 * same Markyos star-and-ring zoom transition between pages.
 *
 * Performance notes:
 *   - The blue radial glow is pre-baked once onto a 256px offscreen canvas
 *     instead of recreating a radial gradient across a 50x-scaled viewport
 *     every frame.
 *   - Canvas DPR is capped at 1.5 (and 2.2M px) to stay locked at 60fps on
 *     high-DPI displays without blurring vector strokes.
 *   - Only `body > main` gently scales on dive (0.95 -> 1), avoiding header
 *     `backdrop-filter` repaints during the zoom.
 */
export const INTRO_SCRIPT = String.raw`(function () {
  var el = document.getElementById("mk-intro");
  var sheet = el && el.firstElementChild;
  var c = sheet && sheet.getContext("2d");
  if (!c) return;

  var READY = 7.2, PI = Math.PI;
  var frame = 0, last = 0, beat = 2.2, dive = 0, began = 0, fonts = false, guard = 0, skipTimer = 0;
  var tempo = 2.0, diveDur = 760, fontsWait = 1800, limitDur = 4500;
  var moves = [], active = false;

  function mix(a, b, t) { return a + (b - a) * t; }
  function bezier(x1, y1, x2, y2) {
    function at(a, b, t) { return 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t; }
    return function (p) {
      if (p <= 0) return 0;
      if (p >= 1) return 1;
      var lo = 0, hi = 1;
      for (var i = 0; i < 16; i++) { var m = (lo + hi) / 2; if (at(x1, x2, m) < p) lo = m; else hi = m; }
      return at(y1, y2, (lo + hi) / 2);
    };
  }
  var settle = bezier(0.72, 0, 0.1, 1), out = bezier(0.12, 0.78, 0.12, 1), soft = bezier(0.45, 0, 0.2, 1);
  var spin = bezier(0.3, 0, 0.1, 1), spinEnd = bezier(0.5, 0, 0.16, 1), reach = bezier(0.75, 0, 0.35, 1);
  var leave = bezier(0.6, 0, 0.2, 1), shrink = bezier(0.45, 0, 0.3, 1), run = bezier(0.62, 0, 0.62, 1);
  var fill = bezier(0.5, 0, 0.12, 1), go = bezier(0.55, 0, 0.35, 1);
  function span(b, from, to, ease) { return (ease || settle)((b - from) / (to - from)); }

  function mark(b, startBeat) {
    var i, spread = span(b, 1.62, 3, leave), stretch = span(b, 2.72, 3.75, reach), open = span(b, 4.6, 5.9);
    c.save();
    c.rotate(-PI * (span(b, 0.1, 3.1, spin) + span(b, 2.85, 4.9) + span(b, 4.5, 7, spinEnd)));
    if (stretch <= 0) {
      var dot = mix(20, 12.5, spread) * span(b, startBeat, startBeat + 0.44, out);
      for (i = 0; i < 4; i++) {
        c.save();
        c.rotate((i >> 1) * PI + (i % 2) * spread * (PI / 2));
        c.fillRect(189.75 - dot / 2, -dot / 2, dot, dot);
        c.restore();
      }
    } else {
      var radius = mix(mix(196, 56, span(b, 3.05, 4.35)), 86.73, open);
      var thin = mix(12.5, 7.5, span(b, 2.72, 3.3, soft));
      var grown = mix(12.5 / 196, PI / 4 + 0.004, stretch);
      c.lineWidth = mix(mix(thin, 37, span(b, 3.2, 4.35)), 45.06, open);
      for (i = 0; i < 4; i++) {
        c.rotate(PI / 2);
        c.beginPath(); c.arc(radius, radius, radius, PI, PI + grown); c.stroke();
        c.beginPath(); c.arc(radius, radius, radius, 1.5 * PI - grown, 1.5 * PI); c.stroke();
      }
    }
    var gone = span(b, 4.55, 5.75, leave);
    if (gone > 0) {
      var along = span(b, 5.36, 6.36, run), r = mix(37.5, 145.02, gone), size = mix(37, 13, span(b, 4.55, 5.3, shrink));
      var length = mix(6.5, 120.97, along), angle = Math.max(0, length - 30.62) / 114.4, half = Math.min(length, 30.62), x = r - 114.4;
      c.lineWidth = mix(mix(13, 9, span(b, 5.36, 5.96, soft)), 59.85, span(b, 6.16, 7.2, fill));
      for (i = 0; i < 4; i++) {
        c.rotate(PI / 2);
        if (along <= 0) { c.fillRect(r - size / 2, -size / 2, size, size); continue; }
        c.beginPath();
        if (angle > 0) { c.arc(x, -30.62, 114.4, -angle, 0); c.arc(x, 30.62, 114.4, 0, angle); }
        else { c.moveTo(r, -half); c.lineTo(r, half); }
        c.stroke();
      }
    }
    c.restore();
  }

  /* The opening in the middle of the star: four arcs, 20.28 out on each axis. */
  function opening() {
    c.beginPath();
    for (var i = 0; i < 4; i++) {
      var t = i * PI / 2, a = 86.73 * Math.SQRT2;
      c.arc(a * Math.cos(t + PI / 4), a * Math.sin(t + PI / 4), 109.26, t + PI + 0.9170, t + PI + 0.6538, true);
    }
    c.closePath();
  }

  var probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  function rgb(value) {
    probe.fillStyle = value;
    probe.fillRect(0, 0, 1, 1);
    return probe.getImageData(0, 0, 1, 1).data;
  }
  function paintOf(a, b, t, alpha) {
    return "rgba(" + Math.round(mix(a[0], b[0], t)) + "," + Math.round(mix(a[1], b[1], t)) + "," + Math.round(mix(a[2], b[2], t)) + "," + alpha + ")";
  }

  var style = getComputedStyle(el), ink = rgb(style.color), ground = rgb(style.backgroundColor), blue = rgb(style.borderTopColor);
  var groundCss = paintOf(ground, ground, 0, 1);
  var inkCss = paintOf(ink, ink, 0, 1);

  /* Pre-bake radial blue glow once into a small 256px sprite for 60fps painting. */
  var glowSprite = document.createElement("canvas");
  glowSprite.width = glowSprite.height = 256;
  var gc = glowSprite.getContext("2d");
  if (gc) {
    var grad = gc.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, paintOf(blue, blue, 0, 1));
    grad.addColorStop(0.45, paintOf(blue, blue, 0, 0.3));
    grad.addColorStop(1, paintOf(blue, blue, 0, 0));
    gc.fillStyle = grad;
    gc.fillRect(0, 0, 256, 256);
  }

  var startBeat = 2.2;

  function end() {
    active = false;
    cancelAnimationFrame(frame);
    clearTimeout(guard);
    clearTimeout(skipTimer);
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (type) { removeEventListener(type, skip, true); });
    moves.forEach(function (m) { try { m.finish(); } catch (e) {} });
    moves = [];
    el.removeAttribute("data-on");
    sheet.width = sheet.height = 0;
  }

  function skip() {
    if (!active || el.getAttribute("data-on") === "skip") return;
    moves.forEach(function (m) { try { m.finish(); } catch (e) {} });
    el.setAttribute("data-on", "skip");
    clearTimeout(skipTimer);
    skipTimer = setTimeout(end, 170);
  }

  function enter(now) {
    dive = now;
    el.setAttribute("data-on", "open");
    var main = document.querySelector("body > main");
    if (main && main.animate) {
      var box = main.getBoundingClientRect();
      main.style.transformOrigin = "50% " + Math.max(0, innerHeight / 2 - box.top) + "px";
      var move = main.animate([{ scale: "0.95" }, { scale: "1" }], {
        duration: diveDur + 260,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
      move.onfinish = move.oncancel = function () { main.style.removeProperty("transform-origin"); };
      moves.push(move);
    }
  }

  function paint(p) {
    var w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2.2e6 / (w * h)));
    var cw = Math.round(w * dpr), ch = Math.round(h * dpr);
    if (sheet.width !== cw || sheet.height !== ch) {
      sheet.width = cw;
      sheet.height = ch;
    }
    var size = Math.max(108, Math.min(164, w * 0.28)) / 350;
    var far = (w + h) / 2 / 18;
    var scale = size * Math.pow(far / size, go(p));
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = "source-over";
    c.fillStyle = groundCss;
    c.fillRect(0, 0, cw, ch);
    c.setTransform(dpr * scale, 0, 0, dpr * scale, cw / 2, ch / 2);

    var light = span(beat, 5.6, 7.2, leave) * 0.55 * (1 - Math.min(1, p * 2.2));
    if (light > 0.01) {
      c.save();
      c.globalAlpha = light;
      c.drawImage(glowSprite, -420, -420, 840, 840);
      c.restore();
    }
    var a = Math.min(1, Math.max(0, (p - 0.28) / 0.24)), b = Math.min(1, Math.max(0, (p - 0.52) / 0.32));
    c.fillStyle = c.strokeStyle = b > 0 ? paintOf(blue, ground, b, 1) : paintOf(ink, blue, a, 1);
    mark(beat, startBeat);
    if (p > 0) {
      c.globalCompositeOperation = "destination-out";
      c.fillStyle = inkCss;
      opening();
      c.fill();
    }
  }

  function tick(now) {
    if (!active) return;
    beat = Math.min(READY, beat + Math.min(last ? now - last : 0, 34) * tempo * 108 / 6e4);
    last = now;
    if (!dive && beat >= READY && (fonts || now - began > fontsWait)) enter(now);
    var p = dive ? (now - dive) / diveDur : 0;
    if (p >= 1) return end();
    paint(p);
    frame = requestAnimationFrame(tick);
  }

  function play(mode) {
    if (document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    end();
    active = true;
    var isRoute = mode === "route";
    startBeat = isRoute ? 4.35 : 2.2;
    beat = startBeat;
    tempo = isRoute ? 3.8 : 2.1;
    diveDur = isRoute ? 520 : 760;
    fontsWait = isRoute ? 0 : 1800;
    limitDur = isRoute ? 1800 : 4500;
    dive = 0;
    last = 0;
    began = performance.now();
    if (isRoute) fonts = true;
    guard = setTimeout(end, limitDur);
    el.setAttribute("data-on", "play");
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (type) {
      addEventListener(type, skip, { capture: true, passive: true });
    });
    paint(0);
    frame = requestAnimationFrame(tick);
  }

  window.__mkPlayIntro = play;

  if (document.fonts) document.fonts.ready.then(function () { fonts = true; });
  else fonts = true;

  if (!/^\/((en|ar)\/?)?$/.test(location.pathname) || location.hash) return;
  try {
    sessionStorage.setItem("mk-intro", "1");
  } catch (e) {}
  play("open");
})();`;
