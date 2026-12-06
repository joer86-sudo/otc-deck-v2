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
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function easeOut(k) { k = clamp(k, 0, 1); return 1 - Math.pow(1 - k, 3); }

  /* ---------- steps ----------
     The studio in the dark, curtains down. Four panels, one per Next ({otc: "next"}, the Next
     button, the right arrow): 0 Create, 1 Curate, 2 Continue, 3 Cultivate.
     Each opens on a small action on the right, for the audience: a click (or Next, or it plays by
     itself after AUTO ms) and it happens in about 1.5 s: 0 a brush paints one bold stroke; 1 scattered
     posters fly up into a lit row on the wall; 2 a flame passes lamp to lamp, lighting each teacher
     of the lineage; 3 a seed drops into the soil and a tree grows. Then the word, its line and the
     boxes land one by one. Back ({otc: "prev"}, the left arrow) returns a panel, settled; back from
     Create sends {otc: "back"} (the deck returns to the cards).
     The slide sends {otc: "step", step} as each begins, and `done` once Cultivate has settled. */
  var STEPS = 5, READY = 2900, OUT = 380, FIRST = 700, AUTO = 2600, ACT = 1500, TEXT = 1100;
  // Continue: the jigsaw waits for the audience (or Next), and takes longer to play out
  // Who we are plays by itself straight away; Continue (the jigsaw) waits for the audience
  var AUTOS = [500, AUTO, AUTO, 1e9, AUTO], ACTS = [3000, ACT, ACT, 2800, ACT], TEXTS = [200, TEXT, TEXT, 2300, TEXT];
  var step = 0, S = [0, 0, 0, 0, 0], from = -1, fast = false, actAt = [null, null, null, null, null];
  var T = 0, last = 0, raf = 0, playing = false, sentDone = false;
  var panels = [0, 1, 2, 3, 4].map(function (i) { return $("p" + i); });
  var parts = panels.map(function (p) { return Array.prototype.slice.call(p.querySelectorAll(".a, .b")); });
  var SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) { var n = document.createElementNS(SVGNS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function ease(k) { k = clamp(k, 0, 1); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }

  /* ---------- the four actions, drawn as SVG; each takes its progress k (0..1) ---------- */
  // 0 Create: the brush travels the stroke, the paint follows it
  var cPath = $("strokeC"), cLen = cPath.getTotalLength(), c2 = panels[1].querySelector(".paint2"), c2Len = c2.getTotalLength();
  [[cPath, cLen], [c2, c2Len]].forEach(function (x) { x[0].style.strokeDasharray = x[1]; });
  function drawCreate(k) {
    var dip = ease(fade(k, 0, .18)), go = ease(fade(k, .18, .82)), p = cPath.getPointAtLength(go * cLen);
    var bx = lerp(560, p.x, dip), by = lerp(640, p.y, dip) - (1 - dip) * 40, tilt = lerp(-30, 18, go);
    $("brush").setAttribute("transform", "translate(" + bx.toFixed(1) + "," + by.toFixed(1) + ") rotate(" + tilt.toFixed(1) + ")");
    $("brush").style.opacity = (1 - fade(k, .86, 1)).toFixed(3);
    cPath.style.strokeDashoffset = (cLen * (1 - go)).toFixed(1); cPath.style.visibility = go > .002 ? "visible" : "hidden";
    var g2 = ease(fade(k, .55, 1)); c2.style.strokeDashoffset = (c2Len * (1 - g2)).toFixed(1); c2.style.visibility = g2 > .002 ? "visible" : "hidden";
  }
  // 1 Curate: six posters lie scattered on the floor, then fly up into two lit rows on the wall
  var POSTERS = [["#d4202b", "#f3ead9"], ["#e7b04a", "#1c1412"], ["#2f6f73", "#f3ead9"], ["#f3ead9", "#d4202b"], ["#7a4fa0", "#f3ead9"], ["#c8643b", "#1c1412"]];
  var frames = POSTERS.map(function (c, i) {
    var g = el("g", {}, $("frames"));
    var cone = el("path", { d: "M-20 -150 L20 -150 L95 96 L-95 96 Z", fill: "url(#cone)", opacity: 0 }, g);
    el("rect", { x: -78, y: -100, width: 156, height: 200, rx: 3, fill: "#1a1210", stroke: "#c9b89a", "stroke-width": 4 }, g);
    el("rect", { x: -66, y: -88, width: 132, height: 176, fill: c[0] }, g);
    if (i % 3 === 0) el("circle", { cx: 0, cy: -10, r: 38, fill: c[1], opacity: .85 }, g);
    else if (i % 3 === 1) el("path", { d: "M-40 30 Q 0 -70 40 30 Z", fill: c[1], opacity: .85 }, g);
    else el("rect", { x: -40, y: -50, width: 80, height: 80, fill: c[1], opacity: .85, transform: "rotate(45)" }, g);
    el("rect", { x: -50, y: 54, width: 100, height: 8, fill: c[1], opacity: .7 }, g);
    var r = seeded(40 + i);
    return { g: g, cone: cone, from: [70 + ((i * 97 + r() * 60) % 480), 600 + ((i * 53 + r() * 40) % 170), (r() - .5) * 90, .62], to: [140 + (i % 3) * 170, 250 + Math.floor(i / 3) * 280, 0, .92] };
  });
  function drawCurate(k) {
    frames.forEach(function (f, i) {
      var e = ease(fade(k, i * .07, .55 + i * .07)), a = f.from, b = f.to, hop = Math.sin(Math.PI * e) * 90;
      f.g.setAttribute("transform", "translate(" + lerp(a[0], b[0], e).toFixed(1) + "," + (lerp(a[1], b[1], e) - hop).toFixed(1) + ") rotate(" + lerp(a[2], b[2], e).toFixed(1) + ") scale(" + lerp(a[3], b[3], e).toFixed(3) + ")");
      f.cone.setAttribute("opacity", fade(k, .6 + i * .05, .85 + i * .05).toFixed(3));
    });
  }
  // 2 Continue: a jigsaw of the four teachers with one piece missing. The audience drags the last piece
  // into place (or clicks, or Next); the seams melt into one picture, and the four portraits come out
  // from it, side by side, each with a name. (Photos: media/elder-*.jpg; the puzzle: media/lineage.jpg.)
  var ELDERS = [["venu", "Guru G. Venu"], ["kanhailal", "Heisnam Kanhailal"], ["richards", "Thomas Richards"], ["hussain", "Adil Hussain"]];
  var PZ = { x: 70, y: 100, n: 3, s: 160 }, LAST = 8;                    // a 3 x 3 puzzle, 480 px; the last piece is bottom right
  var REST = { x: 490, y: 715, r: 12 };                                  // where the loose piece lies
  var jig = $("jigsaw"), jdefs = jig.querySelector("defs");
  // each inner edge gets a tab, in or out, fixed so neighbouring pieces fit
  var tabR = seeded(9), H = [], Vt = [];
  for (var e = 0; e < 12; e++) { H.push(tabR() < .5 ? 1 : -1); Vt.push(tabR() < .5 ? 1 : -1); }
  function side(x0, y0, x1, y1, d) {        // one edge from (x0,y0) to (x1,y1); d = 0 flat, +1/-1 tab to the left/right of travel
    if (!d) return " L" + x1 + " " + y1;
    var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = uy * d, ny = -ux * d;
    function P(t, h) { return (x0 + ux * L * t + nx * L * h).toFixed(1) + " " + (y0 + uy * L * t + ny * L * h).toFixed(1); }
    return " L" + P(.36, 0) + " C" + P(.42, .02) + " " + P(.3, .24) + " " + P(.5, .25) + " C" + P(.7, .24) + " " + P(.58, .02) + " " + P(.64, 0) + " L" + x1 + " " + y1;
  }
  function piecePath(r, c) {
    var s = PZ.s, x = c * s, y = r * s;
    var top = r === 0 ? 0 : -H[(r - 1) * 3 + c], bottom = r === 2 ? 0 : H[r * 3 + c];
    var left = c === 0 ? 0 : -Vt[r * 3 + c - 1], right = c === 2 ? 0 : Vt[r * 3 + c];
    return "M" + x + " " + y + side(x, y, x + s, y, top) + side(x + s, y, x + s, y + s, right) + side(x + s, y + s, x, y + s, bottom) + side(x, y + s, x, y, left) + "Z";
  }
  var board = el("g", { transform: "translate(" + PZ.x + "," + PZ.y + ")" }, jig);
  var hole = el("path", { d: piecePath(2, 2), fill: "#0d0907", stroke: "rgba(201,184,154,.55)", "stroke-width": 2, "stroke-dasharray": "6 6" }, board);
  var pieces = [];
  for (var pr = 0; pr < 3; pr++) for (var pc = 0; pc < 3; pc++) {
    var i9 = pr * 3 + pc, d = piecePath(pr, pc), cid = "pz" + i9;
    var cp = el("clipPath", { id: cid }, jdefs); el("path", { d: d }, cp);
    var g = el("g", { "class": i9 === LAST ? "loose" : "" }, board);
    el("image", { href: "media/lineage.jpg", x: 0, y: 0, width: 480, height: 480, "clip-path": "url(#" + cid + ")", preserveAspectRatio: "none" }, g);
    var edge = el("path", { d: d, fill: "none", stroke: "rgba(20,12,8,.75)", "stroke-width": 2.5 }, g);
    var shine = el("path", { d: d, fill: "none", stroke: "rgba(255,236,200,.35)", "stroke-width": 1 }, g);
    pieces.push({ g: g, edge: edge, shine: shine, cx: pc * 160 + 80, cy: pr * 160 + 80 });
  }
  var lp = pieces[LAST];
  var whole = el("rect", { x: -6, y: -6, width: 492, height: 492, rx: 6, fill: "none", stroke: "#e9dcc4", "stroke-width": 6, opacity: 0 }, board);
  // the four portraits, each starting as its quarter of the picture
  var Q = 240, FINAL = [[165, 210], [455, 210], [165, 560], [455, 560]], TILT = [-3, 2.5, 2, -2.5];
  var prints = ELDERS.map(function (e, i) {
    var g = el("g", { opacity: 0 }, jig);
    el("rect", { x: -Q / 2 - 10, y: -Q / 2 - 10, width: Q + 20, height: Q + 20, rx: 4, fill: "#f3ead9" }, g);
    var img = el("image", { href: "media/elder-" + e[0] + ".jpg", x: -Q / 2, y: -Q / 2, width: Q, height: Q, preserveAspectRatio: "xMidYMid slice" }, g);
    var name = el("text", { y: Q / 2 + 46, "text-anchor": "middle", fill: "#f0e9e3", "font-family": "Figtree, sans-serif", "font-weight": 600, "font-size": 24, opacity: 0 }, g);
    name.textContent = e[1];
    return { g: g, name: name, from: [PZ.x + (i % 2) * Q + Q / 2, PZ.y + Math.floor(i / 2) * Q + Q / 2], to: FINAL[i], tilt: TILT[i] };
  });
  // dragging the loose piece (pointer or touch); dropped near its place, it snaps in
  var drag = null, at = { x: REST.x, y: REST.y, r: REST.r }, snapFrom = null;
  function svgPt(ev) { var m = jig.getScreenCTM(), p = jig.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; return p.matrixTransform(m.inverse()); }
  lp.g.addEventListener("pointerdown", function (ev) {
    if (step !== 3 || actAt[3] != null) return;
    ev.preventDefault(); ev.stopPropagation(); lp.g.setPointerCapture(ev.pointerId);
    var p = svgPt(ev); drag = { dx: at.x - p.x, dy: at.y - p.y }; SND.fx("tick", 0, .3);
  });
  lp.g.addEventListener("pointermove", function (ev) {
    if (!drag) return; var p = svgPt(ev); at.x = p.x + drag.dx; at.y = p.y + drag.dy; at.r = REST.r * .3; render();
  });
  function drop(ev) {
    if (!drag) return; drag = null; ev.stopPropagation();
    var sx = PZ.x + lp.cx, sy = PZ.y + lp.cy;
    if (Math.hypot(at.x - sx, at.y - sy) < 90) act(); else render();
  }
  lp.g.addEventListener("pointerup", drop); lp.g.addEventListener("pointercancel", drop);
  lp.g.addEventListener("click", function (ev) { ev.stopPropagation(); });   // a plain click on the piece is a pick-up, not the action
  function drawContinue(k) {
    var sx = PZ.x + lp.cx, sy = PZ.y + lp.cy, bob = k <= 0 && !drag ? Math.sin(T / 380) * 6 : 0;
    // 0 - .28 the piece flies (or slides, if dropped close) into its place
    var fly = ease(fade(k, 0, .28));
    if (k <= 0) snapFrom = { x: at.x, y: at.y, r: at.r };
    var f = snapFrom || at, x = lerp(f.x, sx, fly), y = lerp(f.y, sy, fly) - Math.sin(Math.PI * fly) * 40 * (Math.hypot(f.x - sx, f.y - sy) > 120 ? 1 : 0), r = lerp(f.r, 0, fly);
    lp.g.setAttribute("transform", "translate(" + (x - sx).toFixed(1) + "," + (y - sy + bob).toFixed(1) + ") rotate(" + r.toFixed(2) + " " + lp.cx + " " + lp.cy + ")" + (k <= 0 ? " scale(1)" : ""));
    lp.g.style.cursor = k <= 0 && step === 3 ? (drag ? "grabbing" : "grab") : "";
    lp.g.style.filter = k <= 0 ? "drop-shadow(0 10px 14px rgba(0,0,0,.6))" : "";
    hole.setAttribute("opacity", (1 - fade(k, .2, .3)).toFixed(3));
    // .28 - .45 the seams melt: one picture, framed
    var melt = ease(fade(k, .28, .45));
    pieces.forEach(function (p) { p.edge.setAttribute("opacity", (1 - melt).toFixed(3)); p.shine.setAttribute("opacity", (1 - melt).toFixed(3)); });
    whole.setAttribute("opacity", (melt * (1 - fade(k, .5, .62))).toFixed(3));
    // .5 - .85 the four portraits come out from the picture and settle side by side; the puzzle gives way
    var out = ease(fade(k, .5, .85)), lift = Math.sin(Math.PI * fade(k, .5, .85));
    board.setAttribute("opacity", (1 - fade(k, .52, .62)).toFixed(3));
    prints.forEach(function (p, i) {
      var o = fade(k, .48, .56), sc = lerp(1, .9, out) + .06 * lift;
      p.g.setAttribute("opacity", o.toFixed(3));
      p.g.setAttribute("transform", "translate(" + lerp(p.from[0], p.to[0], out).toFixed(1) + "," + (lerp(p.from[1], p.to[1], out) - lift * 14).toFixed(1) + ") rotate(" + (p.tilt * out).toFixed(2) + ") scale(" + sc.toFixed(3) + ")");
      p.name.setAttribute("opacity", ease(fade(k, .8 + i * .04, .92 + i * .04)).toFixed(3));
    });
  }
  // 3 Cultivate: a seed drops into the soil; a trunk rises, branches spread, leaves open
  var tr = Array.prototype.slice.call(panels[4].querySelectorAll(".tr")).map(function (p) { var L = p.getTotalLength(); p.style.strokeDasharray = L; return { p: p, L: L, k: +p.dataset.k }; });
  var LEAF = [[310, 420], [440, 456], [180, 426], [400, 346], [220, 342], [360, 400], [262, 396], [470, 430], [150, 400], [330, 350], [290, 335], [420, 380], [200, 380], [250, 450], [380, 470]];
  var leaves = LEAF.map(function (p, i) { var r = seeded(70 + i); return el("circle", { cx: p[0] + (r() - .5) * 30, cy: p[1] + (r() - .5) * 30, r: 30 + r() * 26, fill: ["#5c8a4a", "#6f9a55", "#4f7a40", "#86a860"][i % 4], opacity: 0 }, $("leaves")); });
  function drawCultivate(k) {
    var drop = ease(fade(k, 0, .16));
    $("seed").setAttribute("cy", lerp(300, 722, drop).toFixed(1)); $("seed").setAttribute("opacity", (1 - fade(k, .16, .24)).toFixed(3));
    tr.forEach(function (t) { var a = .2 + t.k * .16, e = ease(fade(k, a, a + .3)); t.p.style.strokeDashoffset = (t.L * (1 - e)).toFixed(1); t.p.style.visibility = e > .002 ? "visible" : "hidden"; });
    leaves.forEach(function (l, i) { var a = .55 + i * .025, e = ease(fade(k, a, a + .2)); l.setAttribute("opacity", (.88 * e).toFixed(3)); l.setAttribute("transform", "translate(" + l.getAttribute("cx") + "," + l.getAttribute("cy") + ") scale(" + e.toFixed(3) + ") translate(" + -l.getAttribute("cx") + "," + -l.getAttribute("cy") + ")"); });
  }
  // 0 Who we are: fifteen points of light arc over "15+", a year each; the three things OTC is
  var wctx = $("wwa").getContext("2d");
  function wchip(s, x, y, a) {
    var g = wctx; g.save(); g.globalAlpha = a; g.font = "600 22px Figtree, sans-serif";
    var w = g.measureText(s).width + 44, h = 48; g.beginPath(); if (g.roundRect) g.roundRect(x - w / 2, y - h / 2, w, h, 24); else g.rect(x - w / 2, y - h / 2, w, h);
    g.fillStyle = "rgba(255,214,160,.07)"; g.fill(); g.strokeStyle = "rgba(240,233,227,.5)"; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = "#fff3e4"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y + 1); g.restore();
  }
  function drawWho(k) {
    var g = wctx, cx = 310; g.clearRect(0, 0, 620, 840);
    var pg = g.createRadialGradient(cx, 520, 0, cx, 520, 300); pg.addColorStop(0, "rgba(255,200,140," + (.14 * ease(fade(k, 0, .3))).toFixed(3) + ")"); pg.addColorStop(1, "rgba(255,200,140,0)");
    g.fillStyle = pg; g.fillRect(0, 200, 620, 640);
    for (var i = 0; i < 15; i++) {
      var a = Math.PI * (1.05 + .9 * i / 14), x = cx + 270 * Math.cos(a), y = 330 + 120 * Math.sin(a), on = easeOut(fade(k, .08 + i * .028, .18 + i * .028));
      if (on <= 0) continue;
      var d = g.createRadialGradient(x, y, 0, x, y, 22); d.addColorStop(0, "rgba(255,226,180," + (.9 * on).toFixed(3) + ")"); d.addColorStop(1, "rgba(255,200,140,0)");
      g.fillStyle = d; g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.fill();
    }
    var n = easeOut(fade(k, 0, .35));
    g.save(); g.globalAlpha = n; g.font = "400 230px 'Instrument Serif', serif"; g.fillStyle = "#fff3e4"; g.textAlign = "center"; g.shadowColor = "rgba(255,190,120,.35)"; g.shadowBlur = 30;
    g.fillText("15+", cx, 520 + (1 - n) * 18); g.restore();
    g.save(); g.globalAlpha = easeOut(fade(k, .25, .45)); g.font = "700 24px Figtree, sans-serif"; g.fillStyle = "#ffcf9a"; g.textAlign = "center"; g.fillText("YEARS", cx, 572); g.restore();
    ["independent production house", "theatre education center", "registered non-profit trust"].forEach(function (s, i) {
      var kk = easeOut(fade(k, .55 + i * .12, .75 + i * .12)); wchip(s, cx, 650 + i * 66 + (1 - kk) * 12, kk);
    });
  }
  var DRAW = [drawWho, drawCreate, drawCurate, drawContinue, drawCultivate];

  // the panel's own clock; when its action happens; when its words begin
  function local() { return T - S[step] - (step === 0 && from < 0 ? FIRST : OUT) + (fast ? 1e5 : 0); }
  function actStart(lt) { return actAt[step] != null ? actAt[step] : AUTOS[step]; }
  function act() {   // the audience's click (or Next before it has happened)
    var lt = local();
    if (actAt[step] != null || lt >= AUTOS[step]) return false;
    actAt[step] = Math.max(lt, 300); render(); return true;
  }
  function render() {
    $("bg").style.opacity = fade(T, 0, 1400).toFixed(3);
    var lt = local(), since = T - S[step], A = actStart(lt), tt = lt - A - TEXTS[step];
    panels.forEach(function (p, i) {
      var on = i === step, leaving = i === from && since < OUT;
      p.style.visibility = on || leaving ? "visible" : "hidden";
      p.style.opacity = on ? "1" : leaving ? (1 - fade(since, 0, OUT)).toFixed(3) : "0";
      if (!on) return;
      p.querySelector(".glow").style.opacity = fade(lt, 0, 1400).toFixed(3);
      var actEl = $("act" + i);
      actEl.style.opacity = fade(lt, 0, 600).toFixed(3);
      actEl.querySelector(".prompt").style.opacity = (lt < A ? fade(lt, 500, 900) * (.6 + .4 * Math.sin(T / 260)) : 1 - fade(lt, A, A + 300)).toFixed(3);
      DRAW[i](fade(lt, A, A + ACTS[i]));
      parts[i].forEach(function (el) {
        var at = +el.dataset.at, k = easeOut(fade(tt, at, at + 650));
        el.style.opacity = k.toFixed(3);
        el.style.transform = "translateY(" + ((1 - k) * (el.classList.contains("b") ? 26 : 16)).toFixed(1) + "px)";
        if (el.classList.contains("b")) el.style.setProperty("--sweep", Math.sin(Math.PI * fade(tt, at + 150, at + 1100)).toFixed(3));
      });
    });
    // sound: the action's effect when it happens (a click, Next, or by itself), a soft tick as each box lands
    if (!fast && !reduced && stage.classList.contains("play")) {
      var key = step + ":" + S[step];
      if (lt >= A && heard[key] == null) { heard[key] = 0; actSound(step); }
      if (heard[key] != null) parts[step].forEach(function (el, j) { if (el.classList.contains("b") && tt >= +el.dataset.at && heard[key] <= j) { heard[key] = j + 1; SND.fx("tick", 0, .22, .2); } });
    }
    $("pager").textContent = (step + 1) + " / " + STEPS;
    $("pager").style.opacity = (fade(tt, 0, 600) * .9).toFixed(3);
    var settled = tt >= READY;
    $("next").hidden = !(settled && step < STEPS - 1 && stage.classList.contains("play"));
    if (settled && step === STEPS - 1) finished();
  }
  /* ---------- sound: the dark studio's quiet music, and each panel's action ---------- */
  var SND = window.OTC_SOUND || { fx: function () {}, bed: function () {}, cancel: function () {}, load: function () { return Promise.resolve(); } };
  var heard = {};
  function actSound(i) {
    if (i === 0) { SND.fx("land", 0, .4); [0, 1, 2].forEach(function (k) { SND.fx("tick", (.55 + k * .12) * ACTS[0], .22, .3); }); }   // Who we are
    else if (i === 1) SND.fx("brush", 0, .6, .3);                              // Create: the brush stroke
    else if (i === 2) SND.fx("posters", 0, .5, .2);                            // Curate: the posters fly up
    else if (i === 3) { SND.fx("snap", .26 * ACTS[3], .6); SND.fx("unveil", .45 * ACTS[3], .5); }   // Continue: the last piece clicks in; the portraits come out
    else SND.fx("seed", 0, .55);                                               // Cultivate: the seed and the tree
  }
  function tick(now) {
    if (!playing) return;
    T += Math.min(100, now - last); last = now;
    render();
    raf = requestAnimationFrame(tick);
  }
  function run() { playing = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function next() {
    if (!stage.classList.contains("play")) return;
    if (act()) return;                                   // Next before the action: it plays the action
    var lt = local(); if (step >= STEPS - 1 || lt - actStart(lt) - TEXTS[step] < READY - 900) return;
    from = step; step++; S[step] = T; fast = false;
    SND.cancel(); SND.fx("push", 0, .3);
    send({ otc: "step", step: step }); render();
  }
  function prev() {
    if (!stage.classList.contains("play")) return;
    if (step === 0) { send({ otc: "back" }); return; }
    from = step; step--; S[step] = T; fast = true; sentDone = false;
    SND.cancel(); SND.fx("push", 0, .25);
    send({ otc: "step", step: step }); render();
  }
  function resetState() { playing = false; cancelAnimationFrame(raf); T = 0; step = 0; S = [0, 0, 0, 0, 0]; from = -1; fast = false; actAt = [null, null, null, null, null]; sentDone = false; render(); }
  function enter(at) {
    stage.classList.add("play");
    loaded.then(function () {
      resetState();
      if (at > 0) { from = -2; step = at; S[at] = 0; fast = true; T = 1400; }
      if (reduced) { fast = true; T = 5000; }
      heard = {}; send({ otc: "step", step: step }); run();
      SND.bed(true, 3);
    });
  }
  function leave() { stage.classList.remove("play"); resetState(); }
  function pause() { playing = false; cancelAnimationFrame(raf); }
  function resume() { if (stage.classList.contains("play")) run(); }
  function finished() { if (!sentDone) { sentDone = true; send({ otc: "done" }); } }

  $("next").addEventListener("click", next);
  [0, 1, 2, 3, 4].forEach(function (i) {
    var a = $("act" + i);
    a.addEventListener("click", function () { if (i === step) act(); });
    a.addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && i === step) { e.preventDefault(); act(); } });
  });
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

  var loaded = Promise.all(Array.prototype.slice.call(document.images).map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); })
    .concat([SND.load(["bed", "land", "brush", "posters", "snap", "unveil", "seed", "tick", "push"])])
    .concat(document.fonts ? ["170px 'Instrument Serif'", "italic 46px 'Instrument Serif'", "500 25px 'Figtree'", "700 19px 'Figtree'"].map(function (f) { return document.fonts.load(f).catch(function () {}); }) : []));

  // test hooks: jump to a step and a time within it (ms); read the clock
  window.__seek = function (k, ms) { playing = false; cancelAnimationFrame(raf); step = k; from = -1; fast = false; actAt = [null, null, null, null, null]; S = [0, 0, 0, 0, 0]; S[k] = 0; T = ms + (k === 0 ? 0 : 1400); if (k > 0) { S[k] = 1400; from = -2; } render(); };
  window.__time = function () { return T; };
  window.__step = function () { return step; };

  resetState();
  addEventListener("load", function () {
    loaded.then(function () { send({ otc: "ready" }); });
    if (!inDeck && !window.OTC_HOLD) enter(0);
  });
})();
