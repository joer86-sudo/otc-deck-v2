(function () {
  var stage = document.getElementById("stage");
  // OTC_STANDALONE lets a viewer page host the slide directly; the deck never sets it
  var inDeck = window.parent !== window && !window.OTC_STANDALONE;
  function send(msg) {
    var m = Object.assign({ otc: "" }, msg);
    if (inDeck) window.parent.postMessage(m, "*");
    window.dispatchEvent(new CustomEvent("otc-out", { detail: m.otc }));
  }
  var reduced = false /* the deck plays the same for every viewer (a "reduce motion" setting was skipping content) */;
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fade(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function easeOut(k) { k = clamp(k, 0, 1); return 1 - Math.pow(1 - k, 3); }
  function ease(k) { k = clamp(k, 0, 1); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function back(k) { k = clamp(k, 0, 1); var c = 1.5; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); }

  /* ---------- steps ----------
     Out of the TV and back into the dark studio, in the Vision, Mission & Values look: one warm light
     travels across the stage with the story; each Next dissolves into the next slide, and its words,
     cards, counters and bars rise in out of a soft blur. 0 Why it matters, 1 Social impact, 2 The budget,
     3 Governance, 4 Reporting, 5 Thank you: there velvet theatre curtains draw in from both sides
     and close. `done` once they have settled. Back returns a slide; back from the first sends
     {otc: "back"} (the deck returns to the festival). */
  var STEPS = 6, READY = [2200, 1900, 3300, 2600, 2100, 1e9], PUSH = 750, OPEN = 1000;
  var CURT = 1500, CLOSE = 2900, DONE_AT = CURT + CLOSE + 1500;
  var step = 0, S = [0, 0, 0, 0, 0, 0], from = -1, dir = 1, fast = false;
  var T = 0, last = 0, raf = 0, playing = false, sentDone = false;
  var slides = [0, 1, 2, 3, 4, 5].map(function (i) { return $("s" + i); });
  /* ---------- Bengaluru's skyline, drawn as line art (slowly, while they read) ----------
     Back: a faint row of the city. Front: Bangalore Palace, Vidhana Soudha, UB City, the metro, rain
     trees. Then, at their feet, tiny artists drawn in the same line: a Kutiyattam actor with his
     mizhavu drummer, a gallery, a small stage with its audience, children at play, a juggling clown.
     Each piece draws itself in turn; the figures are filled with paper so the city stays behind them. */
  var JUGGLE = [];
  (function sky() {
    var NS = "http://www.w3.org/2000/svg", G = 300, at = 1400;
    function mk(parent, d, o) {
      o = o || {}; var p = document.createElementNS(NS, "path"); p.setAttribute("d", d);
      p.setAttribute("class", (o.fill ? "" : "draw ") + (o.cls || "")); if (o.fill) { p.setAttribute("class", "fadein " + (o.cls || "")); }
      if (o.style) p.setAttribute("style", o.style);
      p.dataset.at = o.at != null ? o.at : at; p.dataset.dur = o.dur || 1200; $(parent).appendChild(p); return p;
    }
    function piece(d, dur, fill, parent) { if (fill) mk(parent || "skyMain", fill, { fill: 1, cls: "fillb", at: at + dur * .7 }); mk(parent || "skyMain", d, { dur: dur }); at += dur * .5; }
    var r = seeded(9);
    // the back row: a faint city
    var bk = ""; for (var x = 0; x < 1920;) { var w = 24 + r() * 50, hg = 30 + r() * 120; bk += " M" + x.toFixed(0) + " " + G + " V" + (G - hg).toFixed(0) + " H" + (x + w).toFixed(0) + " V" + G; if (r() < .25) bk += " M" + (x + w * .5).toFixed(0) + " " + (G - hg).toFixed(0) + " V" + (G - hg - 14).toFixed(0); x += w + r() * 8; }
    mk("skyBack", bk, { dur: 3200, cls: "back" }); mk("skyMain", "M0 " + G + " H1920", { dur: 1600, cls: "ground" }); at += 900;
    // Bangalore Palace: Tudor front, four turrets with battlements and pointed caps, arched windows
    var bp = "M250 " + G + " V222 H520 V" + G;
    [262, 334, 436, 508].forEach(function (tx) {
      bp += " M" + (tx - 13) + " " + G + " V176 H" + (tx + 13) + " V" + G;
      for (var c = -13; c < 13; c += 6.5) bp += " M" + (tx + c) + " 176 V170 H" + (tx + c + 3.25) + " V176";
      bp += " M" + (tx - 15) + " 170 L" + tx + " 128 L" + (tx + 15) + " 170 M" + tx + " 128 V118";
      bp += " M" + (tx - 5) + " 210 V200 Q" + tx + " 192 " + (tx + 5) + " 200 V210 Z";
    });
    bp += " M352 222 V200 L385 176 L418 200 V222";
    for (var wx = 282; wx < 500; wx += 22) if (wx < 350 || wx > 420) bp += " M" + wx + " 262 V246 Q" + (wx + 6) + " 238 " + (wx + 12) + " 246 V262 Z";
    bp += " M372 " + G + " V262 Q385 248 398 262 V" + G;
    piece(bp, 2200, "M250 300 V222 H520 V300 Z");
    // Vidhana Soudha: a broad base, the grand stair, twelve columns under the pediment, the drum and dome, corner kiosks
    var vs = "M760 " + G + " V236 H1160 V" + G + " M820 236 V204 H1100 V236";
    for (var s = 0; s < 5; s++) vs += " M" + (898 - s * 7) + " " + (G - s * 4) + " H" + (1022 + s * 7);
    for (var cx = 904; cx <= 1016; cx += 10.2) vs += " M" + cx.toFixed(1) + " 280 V210";
    vs += " M894 210 H1026 M894 210 L960 184 L1026 210 M930 204 L960 192 L990 204";
    vs += " M926 196 V160 H994 V196"; for (var dx = 932; dx <= 988; dx += 8) vs += " M" + dx + " 190 V166";
    vs += " M920 160 H1000 M922 160 C 922 112, 998 112, 998 160 M960 120 V100 M954 100 Q960 88 966 100 Z";
    [[790, 236], [1130, 236], [840, 204], [1080, 204]].forEach(function (k) { var x0 = k[0], y0 = k[1]; vs += " M" + (x0 - 10) + " " + y0 + " V" + (y0 - 14) + " H" + (x0 + 10) + " V" + y0 + " M" + (x0 - 13) + " " + (y0 - 14) + " C " + (x0 - 13) + " " + (y0 - 30) + ", " + (x0 + 13) + " " + (y0 - 30) + ", " + (x0 + 13) + " " + (y0 - 14) + " M" + x0 + " " + (y0 - 28) + " V" + (y0 - 34); });
    for (var vx = 776; vx < 1150; vx += 22) if (vx < 880 || vx > 1036) vs += " M" + vx + " 270 V254 M" + vx + " 284 V276";
    piece(vs, 3000, "M760 300 V236 H820 V204 H926 V160 H922 C 922 114, 998 114, 998 160 H994 V204 H1100 V236 H1160 V300 Z");
    // UB City: the tower with its crown and spire; a neighbour
    var ub = "M1384 " + G + " V70 H1452 V" + G + " M1392 70 V52 H1444 V70 M1402 52 V38 H1434 V52 M1418 38 V6";
    for (var uy = 86; uy < 292; uy += 14) ub += " M1392 " + uy + " H1444";
    ub += " M1466 " + G + " V128 L1490 116 L1514 128 V" + G; for (var uy2 = 140; uy2 < 292; uy2 += 16) ub += " M1472 " + uy2 + " H1508";
    piece(ub, 2400, "M1384 300 V70 H1392 V52 H1402 V38 H1434 V52 H1444 V70 H1452 V300 Z M1466 300 V128 L1490 116 L1514 128 V300 Z");
    // the metro on its viaduct, a train crossing
    var mt = "M1540 226 H1920 M1540 236 H1920";
    for (var px = 1572; px < 1920; px += 96) mt += " M" + (px - 20) + " 236 H" + (px + 20) + " M" + (px - 6) + " 236 V" + G + " M" + (px + 6) + " 236 V" + G;
    piece(mt, 1800);
    var tr = "M1600 226 V208 Q1600 200 1608 200 H1796 Q1810 200 1816 212 L1820 226"; for (var tw = 1614; tw < 1790; tw += 24) tr += " M" + tw + " 206 H" + (tw + 15) + " V216 H" + tw + " Z";
    var train = mk("skyMain", tr, { dur: 1200, cls: "train" }); at += 600;
    // rain trees
    var tt = ""; [[46, 58], [190, 44], [600, 50], [706, 58], [1206, 54], [1300, 44], [1534, 40]].forEach(function (t) {
      var tx = t[0], s = t[1]; tt += " M" + tx + " " + G + " V" + (G - s * .7) + " M" + (tx - 3) + " " + (G - s * .55) + " L" + (tx - s * .35) + " " + (G - s * .85) + " M" + (tx + 3) + " " + (G - s * .6) + " L" + (tx + s * .32) + " " + (G - s * .88);
      tt += " M" + (tx - s * .95) + " " + (G - s * .8) + " C " + (tx - s * 1.15) + " " + (G - s * 1.5) + ", " + (tx - s * .3) + " " + (G - s * 1.9) + ", " + tx + " " + (G - s * 1.6) + " C " + (tx + s * .4) + " " + (G - s * 1.95) + ", " + (tx + s * 1.2) + " " + (G - s * 1.45) + ", " + (tx + s * .95) + " " + (G - s * .8) + " Q" + tx + " " + (G - s * .66) + " " + (tx - s * .95) + " " + (G - s * .8) + " Z"; });
    piece(tt, 2000);
    // birds
    var bd = ""; [[640, 70], [668, 84], [1220, 56], [1250, 44], [1700, 90]].forEach(function (b) { bd += " M" + (b[0] - 8) + " " + b[1] + " Q" + (b[0] - 3) + " " + (b[1] - 6) + " " + b[0] + " " + b[1] + " Q" + (b[0] + 3) + " " + (b[1] - 6) + " " + (b[0] + 8) + " " + b[1]; });
    mk("skyMain", bd, { dur: 1400, cls: "birds" });

    /* ---------- the artists: small 3D figures standing in front of the city ---------- */
    var F = $("skyFolk"); at += 300;
    [["kutiyattam", 128, 92], ["mizhavu", 196, 72], ["gallery", 640, 88], ["actors", 1236, 92], ["kids", 1612, 70], ["clown", 1790, 96]].forEach(function (f) {
      var im = document.createElementNS(NS, "image"), w = f[2] * 1.1;
      im.setAttribute("href", "media/3d/" + f[0] + ".webp"); im.setAttribute("x", f[1] - w / 2); im.setAttribute("y", G + 6 - f[2]); im.setAttribute("width", w); im.setAttribute("height", f[2]);
      im.setAttribute("preserveAspectRatio", "xMidYMax meet"); im.setAttribute("class", "folk3 pop3"); im.dataset.at = at; F.appendChild(im); JUGGLE.push(im); at += 700;
    });
    JUGGLE.at = 0; JUGGLE.train = train;
  })();
  var parts = slides.map(function (s) { return Array.prototype.slice.call(s.querySelectorAll(".up, .pop, .wipe, .card, .grow, .count, .draw, .fadein, .ledger li")); });
  Array.prototype.forEach.call(document.querySelectorAll(".draw"), function (p) { try { p.style.setProperty("--len", Math.ceil(p.getTotalLength())); } catch (e) {} });
  function fmt(n) { return Math.round(n).toLocaleString("en-IN"); }

  function local(i) { return T - S[i] - (i === 0 && from < 0 ? OPEN : PUSH * .55) + (fast ? 1e5 : 0); }
  function animate(i, lt) {
    parts[i].forEach(function (el) {
      var at = +el.dataset.at || 0, c = el.classList;
      if (c.contains("count")) { var k = easeOut(fade(lt, at, at + 1400)); el.textContent = fmt(+el.dataset.to * k) + (k >= 1 && el.dataset.plus ? el.dataset.plus : ""); return; }
      if (c.contains("draw")) { el.style.setProperty("--d", ease(fade(lt, at, at + (+el.dataset.dur || 900))).toFixed(3)); return; }
      if (c.contains("fadein")) { el.style.opacity = fade(lt, at, at + 900).toFixed(3); return; }
      if (el.tagName === "LI") { var kl = fade(lt, at, at + 500); el.style.opacity = easeOut(kl).toFixed(3); el.style.transform = "translateX(" + ((1 - easeOut(kl)) * -24).toFixed(1) + "px)"; el.querySelector(".tick").style.setProperty("--t", back(fade(lt, at + 350, at + 750)).toFixed(3)); return; }
      if (c.contains("artist")) { var ka = fade(lt, at, at + 700); el.style.opacity = easeOut(ka).toFixed(3); el.style.transform = "translateY(" + ((1 - back(ka)) * 40).toFixed(1) + "px) translateY(" + (Math.sin(T / 420 + at) * 3).toFixed(1) + "px)"; return; }
      if (c.contains("grow")) { el.style.setProperty("--g", ease(fade(lt, at, at + 1000)).toFixed(3)); if (!c.contains("up")) return; }
      var k2 = fade(lt, at, at + (c.contains("pop") ? 600 : 700));
      el.style.opacity = easeOut(k2).toFixed(3);
      if (c.contains("pop") || c.contains("card")) el.style.transform = "translateY(" + ((1 - easeOut(k2)) * 40).toFixed(1) + "px) scale(" + (.9 + .1 * back(k2)).toFixed(4) + ")";
      else if (c.contains("wipe")) el.style.clipPath = "inset(0 " + ((1 - ease(k2)) * 100).toFixed(1) + "% 0 0 round 22px)";
      else el.style.transform = "translateY(" + ((1 - easeOut(k2)) * 30).toFixed(1) + "px)";
      if (!c.contains("wipe")) el.style.filter = k2 < 1 ? "blur(" + ((1 - easeOut(k2)) * 7).toFixed(2) + "px)" : "";
    });
  }
  /* ---------- the light: one warm spotlight that glides across the dark studio from slide to slide ---------- */
  var LIGHTS = [{ x: 700, y: 360, r: 900 }, { x: 1220, y: 420, r: 900 }, { x: 760, y: 420, r: 950 }, { x: 1180, y: 460, r: 950 }, { x: 760, y: 460, r: 950 }, { x: 960, y: 470, r: 760 }];
  var L = null, Lfrom = null, Lat = 0, fxc = $("fx").getContext("2d"), WARM = "255,200,140";
  var MOTES = (function () { var r = seeded(11), m = []; for (var i = 0; i < 70; i++) m.push({ x: r() * 1920, y: r() * 1080, s: .6 + r() * 1.6, v: 6 + r() * 14, ph: r() * 6.28 }); return m; })();
  function drawLight(l) {
    var c = fxc; c.clearRect(0, 0, 1920, 1080);
    var g = c.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
    g.addColorStop(0, "rgba(" + WARM + "," + (.15 * l.a).toFixed(3) + ")"); g.addColorStop(.55, "rgba(" + WARM + "," + (.05 * l.a).toFixed(3) + ")"); g.addColorStop(1, "rgba(" + WARM + ",0)");
    c.fillStyle = g; c.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
    var fy = 960, pr = l.r * .7, bg = c.createLinearGradient(0, 0, 0, fy);
    bg.addColorStop(0, "rgba(" + WARM + "," + (.06 * l.a).toFixed(3) + ")"); bg.addColorStop(1, "rgba(" + WARM + "," + (.015 * l.a).toFixed(3) + ")");
    c.fillStyle = bg; c.beginPath(); c.moveTo(l.x - 40, 0); c.lineTo(l.x + 40, 0); c.lineTo(l.x + pr, fy); c.lineTo(l.x - pr, fy); c.closePath(); c.fill();
    c.save(); c.translate(l.x, fy); c.scale(1, .16); var pg = c.createRadialGradient(0, 0, 0, 0, 0, pr);
    pg.addColorStop(0, "rgba(" + WARM + "," + (.26 * l.a).toFixed(3) + ")"); pg.addColorStop(1, "rgba(" + WARM + ",0)");
    c.fillStyle = pg; c.beginPath(); c.arc(0, 0, pr, 0, Math.PI * 2); c.fill(); c.restore();
    MOTES.forEach(function (m) {
      var y = (m.y - T / 1000 * m.v) % 1080; if (y < 0) y += 1080;
      var x = m.x + Math.sin(T / 2400 + m.ph) * 18, d = Math.hypot(x - l.x, (y - l.y) * .8) / (l.r * 1.1), a = (1 - clamp(d, 0, 1)) * .5 * l.a;
      if (a <= .01) return; c.fillStyle = "rgba(255,230,190," + a.toFixed(3) + ")"; c.beginPath(); c.arc(x, y, m.s, 0, Math.PI * 2); c.fill();
    });
  }
  function render() {
    var since = T - S[step], moving = from >= 0 && !fast && since < PUSH;
    // the opening: the dark studio and the light come up, then the first slide rises in
    var op = from < 0 && step === 0 ? T : 1e9;
    $("bright").style.opacity = "0";
    $("bg").style.opacity = (op < 1e8 ? fade(op, 0, 900) * .9 : .9).toFixed(3);
    $("deck").style.opacity = (op < 1e8 ? fade(op, 300, 1100) : 1).toFixed(3);
    var tgt = LIGHTS[step], a = op < 1e8 ? fade(op, 0, 1200) : 1;
    if (step === 5) a *= 1 - fade(local(5) - CURT, 0, 1600) * .7;    // the light dims as the curtains close
    if (!L) L = { x: tgt.x, y: tgt.y, r: tgt.r };
    if (Lfrom) { var lk = ease(fade(T, Lat, Lat + 1500)); L = { x: lerp(Lfrom.x, tgt.x, lk), y: lerp(Lfrom.y, tgt.y, lk), r: lerp(Lfrom.r, tgt.r, lk) }; if (lk >= 1) Lfrom = null; }
    else L = { x: tgt.x, y: tgt.y, r: tgt.r };
    drawLight({ x: L.x, y: L.y, r: L.r, a: a });
    slides.forEach(function (s, i) {
      var on = i === step, out = i === from && moving;
      s.style.visibility = on || out ? "visible" : "hidden";
      var o = on ? (from >= 0 && !fast ? fade(since, PUSH * .35, PUSH * .35 + 650) : 1) : out ? 1 - fade(since, 0, PUSH * .55) : 0;
      s.style.opacity = o.toFixed(3);
      s.style.filter = o < 1 ? "blur(" + ((1 - o) * 8).toFixed(2) + "px)" : "";
      s.style.transform = on ? "translateY(" + ((1 - o) * 14).toFixed(1) + "px)" : "";
      if (on) { animate(i, local(i)); if (LIVE[i]) LIVE[i](local(i)); }
    });
    $("pager").textContent = step < STEPS - 1 ? (step + 1) + " / " + (STEPS - 1) : "";
    // the curtains, on the last slide
    var lt = local(5), c = step === 5 ? lt - CURT : -1;
    curtain(c);
    sounds(step, local(step), c);
    var settled = step < STEPS - 1 && local(step) >= READY[step];
    $("next").hidden = !(settled && stage.classList.contains("play"));
    if (step === STEPS - 1 && c >= CLOSE + 1500) finished();
  }


  /* ---------- the living bits ---------- */
  // governance: coins travel from the account to the tranches to the audit, each ticked off at the end
  var money = $("money"), ICONS = [[580, 458], [1157, 458], [1734, 458]], coins = [], chips = [], oks = [];
  ["Set-up", "End of training", "Fellowship mid-point", "After the festival"].forEach(function (t, i) {
    var c = document.createElement("span"); c.className = "chip"; c.textContent = t; c.style.left = (1157 + (i - 1.5) * 250) + "px"; c.style.top = "368px"; money.appendChild(c); chips.push(c); });
  for (var ci = 0; ci < 1; ci++) { var c = document.createElement("span"); c.className = "coin3"; money.appendChild(c); coins.push(c);
    var ok = document.createElement("img"); ok.className = "ok"; ok.src = "media/3d/check.webp"; ok.alt = ""; ok.style.left = ICONS[2][0] + "px"; ok.style.top = (ICONS[2][1] - 70) + "px"; money.appendChild(ok); oks.push(ok); }
  var CYCLE = 3000, TRIP = 1900;   // one coin, once every three seconds
  function t0cur(lt) { return Math.floor(Math.max(0, lt - 1800) / CYCLE) % 4; }
  function liveMoney(lt) {
    var on = fade(lt, 1700, 2100);
    coins.forEach(function (c, i) {
      var t = lt - 1800, n = Math.floor(t / CYCLE), tm = t - n * CYCLE, k = t < 0 ? -1 : clamp(tm / TRIP, 0, 1), show = t >= 0 ? 1 : 0;
      var seg = k < .5 ? 0 : 1, sk = seg === 0 ? ease(k / .45) : ease((k - .55) / .45), a = ICONS[seg], b = ICONS[seg + 1];
      var x = a[0] + (b[0] - a[0]) * clamp(sk, 0, 1), y = a[1] + (b[1] - a[1]) * clamp(sk, 0, 1) - Math.sin(Math.PI * clamp(sk, 0, 1)) * 110;
      c.style.left = x.toFixed(1) + "px"; c.style.top = y.toFixed(1) + "px";
      c.style.opacity = (show * on * fade(k, 0, .04) * (1 - fade(k, .95, 1))).toFixed(3);
      c.style.backgroundPositionX = (-64 * (Math.floor(k * 48) % 16)) + "px";
      var o = oks[i], ko = fade(tm, TRIP - 100, TRIP + 200), kf = 1 - fade(tm, TRIP + 650, TRIP + 950);
      o.style.opacity = (show * on * Math.min(ko * 3, 1) * kf).toFixed(3); o.style.transform = "scale(" + back(ko).toFixed(3) + ")";
    });
    var cur = t0cur(lt);
    chips.forEach(function (c, i) { c.style.opacity = (on * (i === cur ? 1 : .35)).toFixed(3); c.style.background = i === cur ? "#d4202b" : ""; c.style.color = i === cur ? "#fff" : ""; });
  }
  // reporting: A, an audit page slides in and is stamped "CA certified"; B, a timeline from June 2027 to March 2028
  // with a report sent off every two months; C, the pieces fly together into one bound Impact Report
  function liveReport(lt) {
    var a = Math.max(0, lt - 1300) % 4200, pg = $("anA").querySelector(".pg3"), st = $("anA").querySelector(".stamp3"), ink = $("anA").querySelector(".ink");
    var pin = ease(fade(a, 0, 600)), pout = fade(a, 3700, 4200);
    pg.style.transform = "translateX(" + ((1 - pin) * -200 + pout * 200).toFixed(1) + "px)"; pg.style.opacity = (pin * (1 - pout)).toFixed(3);
    var down = ease(fade(a, 800, 1150)), up = ease(fade(a, 1350, 1800));
    st.style.transform = "translateY(" + (-120 + 120 * down - 140 * up).toFixed(1) + "px)"; st.style.opacity = (fade(a, 700, 850) * (1 - fade(a, 1600, 1800))).toFixed(3);
    ink.style.opacity = (a > 1150 ? 1 - pout : 0).toFixed(3); ink.style.transform = "rotate(-14deg) scale(" + (a > 1150 ? 1 + .15 * Math.exp(-(a - 1150) / 90) : 1).toFixed(3) + ")";
    var b = Math.max(0, lt - 1600) % 6000, prog = clamp(b / 4600, 0, 1);
    $("dotB").style.width = (88 * prog).toFixed(2) + "%";
    Array.prototype.forEach.call($("anB").querySelectorAll(".env"), function (e, i) {
      var m = i * 2 + 1, at = m / 9 * 4600, k = fade(b, at, at + 1100), x = 6 + 88 * m / 9;
      e.style.left = x + "%"; e.style.top = (92 - ease(k) * 70) + "px";
      e.style.opacity = (k > 0 ? Math.min(1, k * 5) * (1 - fade(k, .7, 1)) : 0).toFixed(3);
      e.style.transform = "translateX(" + (ease(k) * 40).toFixed(1) + "px) scale(" + (.6 + .4 * Math.min(1, k * 3)).toFixed(3) + ")";
    });
    var cC = Math.max(0, lt - 1900) % 5600, its = $("anC").querySelectorAll(".it"), W = $("anC").clientWidth || 380;
    var START = [[.12, .25], [.88, .25], [.12, .78], [.88, .78]];
    Array.prototype.forEach.call(its, function (e, i) {
      var k = ease(fade(cC, 300 + i * 450, 1000 + i * 450)), s = START[i];
      e.style.left = (W * (s[0] + (.5 - s[0]) * k)).toFixed(1) + "px"; e.style.top = (170 * (s[1] + (.5 - s[1]) * k)).toFixed(1) + "px";
      e.style.opacity = (fade(cC, 0, 300) * (1 - fade(k, .85, 1))).toFixed(3); e.style.transform = "scale(" + (1 - .5 * k).toFixed(3) + ")";
    });
    var bk = back(fade(cC, 2050, 2550)), bo = 1 - fade(cC, 5200, 5600);
    var book = $("anC").querySelector(".book3"); book.style.transform = "scale(" + (.35 + .65 * bk).toFixed(3) + ")"; book.style.opacity = (fade(cC, 1950, 2200) * bo).toFixed(3);
  }
  function liveSky(lt) {
    JUGGLE.forEach(function (im, i) {
      var at = +im.dataset.at, k = fade(lt, at, at + 700);
      im.style.opacity = easeOut(k).toFixed(3);
      im.style.transform = "translateY(" + ((1 - back(k)) * 30 + Math.sin(lt / 500 + i) * (i === 5 ? 2 : .6)).toFixed(1) + "px)";
    });
  }
  var LIVE = [liveSky, null, null, liveMoney, liveReport, null];
  // why it matters: Learn more opens a card
  Array.prototype.forEach.call(document.querySelectorAll("#s0 .card, #s1 .tier"), function (cd) {
    cd.querySelector(".more").addEventListener("click", function (e) { e.stopPropagation(); var o = cd.classList.toggle("open"); this.textContent = o ? "Close" : "Learn more"; });
  });

  /* ---------- the curtains: burgundy velvet, gathered at the sides, drawn to the centre ----------
     WebGL: each curtain is a field of vertical folds whose count is fixed, so as it travels the
     folds open out from tight gathers; the light comes from above the stage; the velvet's pile
     catches it on the sides of each fold (sheen); the leading edges trail at the hem and sway as
     they stop; a valance with a gold trim drops in first. */
  var gl = $("curtain").getContext("webgl", { premultipliedAlpha: true, alpha: true }), U = {};
  if (gl) {
    var vs = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
    var fs = [
      "precision highp float;",
      "uniform vec2 R; uniform float E, SW, VAL, TM, V;",
      "float h1(float n){ return fract(sin(n) * 43758.5453); }",
      "float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h1(i), h1(i + 1.), f); }",
      "float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }",
      "float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);",
      "  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }",
      "vec3 toS(vec3 c){ return pow(max(c, 0.), vec3(1. / 2.2)); }",
      "// the cloth: a height field across its width; u = 0 at the side .. 1 at the leading edge; y = 0 top .. 1 bottom",
      "float cloth(float u, float y, float side){",
      "  float ph = 13. * u + .55 * n1(u * 3.3 + side * 11.) + .12 * sin(y * 2.4 + u * 7. + side);",
      "  float h = .6 * sin(6.2832 * ph) + .26 * sin(6.2832 * 1.93 * ph + 1.7) + .14 * sin(6.2832 * .47 * ph + .6);",
      "  h += V * .5 * sin(6.2832 * (2.6 * u - TM * 1.3)) * (.3 + y);",
      "  return h;",
      "}",
      "vec4 drape(float d, float y, float side){",
      "  float xe = E - (SW * pow(y, 1.7) * .055 - .003 * sin(y * 7. + side * 2.)) * smoothstep(0., .12, E);",
      "  xe = max(xe, .0005);",
      "  float cov = smoothstep(xe + .0015, xe - .0015, d) * step(.002, E);",
      "  float shadow = (1. - cov) * smoothstep(.05, 0., d - xe) * .35 * smoothstep(0., .04, E);",
      "  if (cov <= 0.) return vec4(0., 0., 0., shadow);",
      "  float s = clamp(d / xe, 0., 1.);",
      "  float g = mix(2.4, 1.18, smoothstep(.05, .5, E));                    // gathered at the side, spread near the edge",
      "  float u = 1. - pow(1. - s, g), dus = g * pow(1. - s, g - 1.);",
      "  float eps = .0012, hc = cloth(u, y, side), dh = (cloth(u + eps, y, side) - cloth(u - eps, y, side)) / (2. * eps);",
      "  float depth = .0062 * mix(.7, 1.25, y) * (.75 + .3 * clamp(dus, 0., 2.5));",
      "  float slope = dh * dus / xe * depth * (side > .5 ? -1. : 1.);",
      "  vec3 n = normalize(vec3(-slope, .05 + .04 * sin(u * 40.), 1.));",
      "  float px = gl_FragCoord.x / R.x;",
      "  vec3 L = normalize(vec3((.5 - px) * .9, .5, .75));",
      "  float ndl = max(dot(n, L), 0.);",
      "  float tilt = clamp(length(n.xy), 0., 1.);",
      "  float sheen = smoothstep(.12, .8, tilt);                                 // velvet: bright on the turning sides",
      "  float ao = .18 + .82 * smoothstep(-1.15, .85, hc);                       // deep in the troughs",
      "  vec2 q = gl_FragCoord.xy;",
      "  float pile = .9 + .14 * noise(vec2(q.x * .6, q.y * .035)) + .08 * noise(q * .012) + .04 * hash(q);",
      "  vec3 base = vec3(.2, .006, .018), shine = vec3(.62, .09, .13);",
      "  vec3 col = (base * (.1 + 1.25 * ndl) * ao + shine * sheen * .32 * (.35 + .65 * ndl) * ao) * pile;",
      "  float e = (xe - d) / max(xe, .001) * xe;                                    // distance in from the leading edge",
      "  col *= mix(.35, 1., smoothstep(0., .022, e));                             // its turned edge",
      "  col += shine * .25 * exp(-pow((e - .009) / .004, 2.)) * smoothstep(.02, .2, E);",
      "  float spot = .45 + .9 * exp(-((px - .5) * (px - .5) * 3.2 + (y - .32) * (y - .32) * 2.2));",
      "  col *= spot * (1. - .45 * smoothstep(.7, 1., y)) * (.75 + .25 * smoothstep(.0, .25, y));",
      "  return vec4(toS(col) * cov, max(cov, shadow));",
      "}",
      "void main(){",
      "  vec2 p = gl_FragCoord.xy / R; float y = 1. - p.y;",
      "  vec4 r = drape(1. - p.x, y, 1.), l = drape(p.x, y, 0.);",
      "  vec4 c = vec4(r.rgb + l.rgb * (1. - r.a), r.a + l.a * (1. - r.a));",
      "  // the valance: a flat pleated band, swags below it, a gold rope and fringe; it drops in first",
      "  float off = (1. - VAL) * .3; float yv = y + off;",
      "  float sw = 7., sx = fract(p.x * sw), sid = floor(p.x * sw);",
      "  float band = .055, sag = .075 + .01 * h1(sid), yb = band + sag * (1. - pow(2. * sx - 1., 2.));",
      "  if (VAL > 0. && yv < yb + .028) {",
      "    vec3 col;",
      "    if (yv < band) {",
      "      float pl = sin(p.x * R.x * .09); vec3 n = normalize(vec3(.35 * cos(p.x * R.x * .09), .2, 1.));",
      "      col = vec3(.2, .006, .018) * (.4 + .9 * max(dot(n, vec3(0., .5, .85)), 0.)) * (.85 + .15 * pl);",
      "      col = mix(col, vec3(.55, .36, .1) * 1.3, smoothstep(band - .01, band - .004, yv) * (1. - smoothstep(band - .002, band, yv)));",
      "    } else if (yv < yb) {",
      "      float v = (yv - band) / (yb - band);",
      "      float f = sin(v * 3.1416 * 3.5 + (2. * sx - 1.) * (2. * sx - 1.) * 2.);",
      "      vec3 n = normalize(vec3((2. * sx - 1.) * .5, .55 * f, 1.));",
      "      float ndl = max(dot(n, normalize(vec3(0., .5, .8))), 0.), sh = smoothstep(.15, .8, length(n.xy));",
      "      col = (vec3(.2, .006, .018) * (.12 + 1.2 * ndl) + vec3(.62, .09, .13) * sh * .28) * (.55 + .45 * smoothstep(-1., 1., f));",
      "      float rope = smoothstep(yb - .012, yb - .006, yv);",
      "      col = mix(col, vec3(.6, .4, .12) * (1. + .4 * sin(p.x * R.x * .5 + yv * 300.)), rope);",
      "    } else {",
      "      float th = step(.45, fract(p.x * R.x / 4.)), len = .022 + .006 * h1(floor(p.x * R.x / 4.));",
      "      float a = th * (1. - smoothstep(len - .004, len, yv - yb));",
      "      if (a <= 0.) { gl_FragColor = c; return; }",
      "      col = vec3(.55, .36, .1) * (.8 + .5 * noise(vec2(p.x * R.x * .3, yv * 400.)));",
      "      c = vec4(toS(col) * a + c.rgb * (1. - a), a + c.a * (1. - a)); gl_FragColor = c; return;",
      "    }",
      "    c = vec4(toS(col), 1.);",
      "  } else if (VAL > 0. && yv < yb + .06) { c.rgb *= .75; c.a = max(c.a, .3 * (1. - (yv - yb - .028) / .032)); }",
      "  gl_FragColor = c;",
      "}"].join("\n");
    function sh(t, src) { var s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; }
    var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
    var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["R", "E", "SW", "VAL", "TM", "V"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
    gl.uniform2f(U.R, 1920, 1080);
  }
  function curtain(c) {
    if (!gl) return;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (c < 0) return;
    var val = easeOut(fade(c, 0, 700));
    var k = fade(c, 500, 500 + CLOSE), e = ease(k), E = .545 * e;
    // the hem trails while they travel, then swings past and settles
    var vel = k > 0 && k < 1 ? (ease(Math.min(1, k + .01)) - e) / .01 : 0, after = Math.max(0, c - 500 - CLOSE);
    var sw = vel * .9 + (k >= 1 ? -Math.exp(-after / 380) * Math.sin(after / 1000 * 2 * Math.PI * 1.4) * .55 : 0);
    gl.uniform1f(U.E, E); gl.uniform1f(U.SW, sw); gl.uniform1f(U.VAL, val); gl.uniform1f(U.TM, T / 1000); gl.uniform1f(U.V, Math.min(1, Math.abs(vel)) + Math.abs(sw) * .3);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /* ---------- sound: the score (see MIX below); each slide's moving parts make their sound as they happen;
     the curtains close with a swish of velvet, and Vivek's own line comes back, echoing in the empty theatre
     ("...we urgently need spaces that remind us what it actually feels to be fully alive."), into a final chord ---------- */
  var SND = window.OTC_SOUND || { fx: function () {}, bed: function () {}, cancel: function () {}, load: function () { return Promise.resolve(); } };
  var heard = {};
  /* the score (Kalyani), low and mellow under the reading, growing very gradually: a soft pad throughout; the
     violin and a gentle drum join slide by slide. Each slide also has its own light touch that melts away on the
     next click: santoor (why it matters), bansuri (impact), veena (budget), soft clock-like santoor (governance),
     bansuri (reporting), and on Thank you a fuller drum and the violin high, a soft swell (finale), then quiet
     for the curtains and Vivek's line */
  var MIX = [{ pad: .5, why: .5 }, { pad: .5, song: .3, impact: .5 }, { pad: .5, song: .4, pulse: .25, budget: .5 },
             { pad: .5, song: .45, pulse: .3, gov: 1 }, { pad: .5, song: .5, pulse: .35, report: .5 }, { pad: .5, song: .55, pulse: .35, thanks: .6 }];
  function once(key, fn) { if (!heard[key]) { heard[key] = 1; fn(); } }
  function sounds(i, lt, c) {
    if (fast || reduced || !stage.classList.contains("play") || !playing) return;
    var id = i + ":" + S[i] + ":";
    if (i === 3 && lt >= 1800 + TRIP - 100) { var n = Math.floor((lt - 1800 - TRIP + 100) / CYCLE); once(id + "coin" + n, function () { SND.fx("coin", 0, .18, .5); }); }
    if (i === 4) {
      if (lt >= 1300 + 1150) { var a = Math.floor((lt - 1300 - 1150) / 4200); once(id + "stamp" + a, function () { SND.fx("stamp", 0, .28, -.4); }); }
      var b = lt - 1600; if (b >= 0) { var bc = Math.floor(b / 6000), bt = b % 6000;
        [0, 1, 2].forEach(function (k) { if (bt >= (k * 2 + 1) / 5 * 4600) once(id + "env" + bc + "-" + k, function () { SND.fx("flutter", 0, .1, 0); }); }); }
      var cc = lt - 1900; if (cc >= 2050) { var cn = Math.floor((cc - 2050) / 5600); once(id + "book" + cn, function () { SND.fx("land", 0, .2, .45); }); }
    }
    if (i === 5 && c >= 500) once(id + "velvet", function () { SND.fx("velvet", 0, .25); SND.mix({}, 2.2); SND.fx("ending", 0, .85); });
  }
  function tick(now) {
    if (!playing) return;
    T += Math.min(100, now - last); last = now;
    render();
    raf = requestAnimationFrame(tick);
  }
  function run() { playing = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function next() {
    if (!stage.classList.contains("play") || step >= STEPS - 1 || local(step) < Math.min(READY[step], 1200)) return;
    Lfrom = L ? { x: L.x, y: L.y, r: L.r } : null; Lat = T;
    from = step; step++; dir = 1; S[step] = T; fast = false;
    SND.cancel(); SND.fx("push", 0, .07); SND.mix(MIX[step], 3.5);
    if (step === STEPS - 1) SND.fx("finale", 0, .55);           // Thank you: the culmination
    send({ otc: "step", step: step }); render();
  }
  function prev() {
    if (!stage.classList.contains("play")) return;
    if (step === 0) { send({ otc: "back" }); return; }
    Lfrom = L ? { x: L.x, y: L.y, r: L.r } : null; Lat = T;
    from = step; step--; dir = -1; S[step] = T; fast = true; sentDone = false;
    SND.cancel(); SND.fx("push", 0, .10); SND.mix(MIX[step], 1.5);
    send({ otc: "step", step: step }); render();
  }
  function resetState() { L = null; Lfrom = null; playing = false; cancelAnimationFrame(raf); T = 0; step = 0; S = [0, 0, 0, 0, 0, 0]; from = -1; dir = 1; fast = false; sentDone = false; render(); }
  function enter(at) {
    stage.classList.add("play");
    loaded.then(function () {
      resetState();
      if (at > 0) { step = at; from = -2; S[at] = -PUSH; fast = true; T = 1200; }
      if (reduced) { step = STEPS - 1; from = -2; fast = true; T = 1200; }
      heard = {}; send({ otc: "step", step: step }); run();
      SND.mix(MIX[step], fast ? 1.5 : 4);
      if (step === STEPS - 1 && !fast) SND.fx("finale", 0, .55);
    });
  }
  function leave() { stage.classList.remove("play"); resetState(); }
  function pause() { playing = false; cancelAnimationFrame(raf); }
  function resume() { if (stage.classList.contains("play")) run(); }
  function finished() { if (!sentDone) { sentDone = true; send({ otc: "done" }); } }

  $("next").addEventListener("click", next);
  addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
  });
  window.addEventListener("message", function (e) {
    var m = e.data && e.data.otc;
    if (m === "enter") enter(e.data.step || 0); else if (m === "leave") leave();
    else if (m === "pause") pause(); else if (m === "resume") resume();
    else if (m === "next") next(); else if (m === "prev") prev();
  });

  function fit() { stage.style.setProperty("--k", String(Math.min(innerWidth / 1920, innerHeight / 1080))); }
  addEventListener("resize", fit); fit();
  var sndLoad = Promise.all([SND.loadLayers(), SND.load(["finale", "push", "coin", "stamp", "flutter", "land", "velvet", "ending"])]);
  var loaded = Promise.all([sndLoad].concat(document.fonts ? ["84px 'Instrument Serif'", "italic 250px 'Instrument Serif'", "500 23px 'Figtree'", "800 22px 'Figtree'", "700 28px 'Figtree'"].map(function (f) { return document.fonts.load(f).catch(function () {}); }) : []));

  // test hooks: jump to a step and a time within it (ms)
  window.__seek = function (k, ms) { playing = false; cancelAnimationFrame(raf); step = k; from = k === 0 ? -1 : -2; fast = false; S = [0, 0, 0, 0, 0, 0]; S[k] = 0; T = ms + (k === 0 ? 0 : PUSH * .55); if (k === 0) T = ms; render(); };
  window.__time = function () { return T; };
  window.__step = function () { return step; };

  resetState();
  addEventListener("load", function () {
    loaded.then(function () { send({ otc: "ready" }); });
    if (!inDeck && !window.OTC_HOLD) enter(0);
  });
})();
