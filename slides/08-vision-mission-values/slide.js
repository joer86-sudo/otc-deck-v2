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
  function lerp(a, b, k) { return a + (b - a) * k; }
  function fade(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function ease(k) { k = clamp(k, 0, 1); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function easeOut(k) { k = clamp(k, 0, 1); return 1 - Math.pow(1 - k, 3); }
  function seeded(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  /* ---------- the story (Vivek's document, "OTC - Vision, Mission, Values", in his words) ----------
     One light travels through the dark studio and tells it, a step per Next ({otc: "next"}, the Next
     button, the right arrow). Each step plays by itself; Next before it has finished lets it settle.
       0  Vision: a tiny light; the sentence comes word by word as the light opens into a warm pool
       ("who we are", the mission's opening, now opens the Who Are We section)
       1  Mission, why we exist: a door opens, light spills out; learn · experiment · fail · grow
       2  Mission, where we work: Our Theatre Studio glows; rings spread to Bengaluru, tier-two towns,
          India, international platforms
       3  Mission, who we serve: three pools of light; artists, learners, audiences step in
       4  Values: a warm-up circle on the floor; each value steps into its own light (a note each);
          then the circle joins into one ring of light. `done`.
     Back ({otc: "prev"}, the left arrow) returns a step, settled; back from the Vision sends {otc: "back"}. */
  var STEPS = 5, READY = [5600, 6400, 4800, 5000, 9400], OUT = 900;
  var step = 0, S = [0, 0, 0, 0, 0], from = -1, fast = false, T = 0, last = 0, raf = 0, playing = false, sentDone = false;
  var panels = [0, 1, 2, 3, 4].map(function (i) { return $("p" + i); });

  // the Vision, word by word (the italic words stay italic)
  (function splitVision() {
    var v = $("vline"), out = [], n = 0;
    Array.prototype.slice.call(v.childNodes).forEach(function (node) {
      var em = node.nodeType === 1, words = node.textContent.split(/(\s+)/);
      words.forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { out.push(document.createTextNode(" ")); return; }
        var s = document.createElement(em ? "em" : "span"); s.className = "w"; s.textContent = w; s.dataset.at = 700 + n * 150; n++; out.push(s);
      });
    });
    v.replaceChildren.apply(v, out);
  })();
  var parts = panels.map(function (p) { return Array.prototype.slice.call(p.querySelectorAll(".ph, .w")); });
  var cols = Array.prototype.slice.call(document.querySelectorAll(".col"));

  /* ---------- the light: where it stands for each step; it glides between them ---------- */
  function lightFor(i, lt) {
    if (i === 0) { var o = easeOut(fade(lt, 300, 5200)); return { x: 960, y: 440, r: lerp(50, 620, o), a: lerp(.5, 1, o) }; }
    if (i === 4) return { x: 960, y: 480, r: 720, a: .85 };
    return { x: 1400, y: 560, r: 470, a: .95 };
  }
  var L = { x: 960, y: 440, r: 50, a: 0 }, Lfrom = null, Lat = 0;
  function local(i) { return T - S[i] + (fast ? 1e5 : 0); }

  var ctx = $("fx").getContext("2d");
  var WARM = "255,200,140";
  function drawLight(l) {
    var g = ctx.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.r);
    g.addColorStop(0, "rgba(" + WARM + "," + (.17 * l.a).toFixed(3) + ")"); g.addColorStop(.55, "rgba(" + WARM + "," + (.06 * l.a).toFixed(3) + ")"); g.addColorStop(1, "rgba(" + WARM + ",0)");
    ctx.fillStyle = g; ctx.fillRect(l.x - l.r, l.y - l.r, l.r * 2, l.r * 2);
    // the beam from the rig above, and its pool on the floor
    var fy = 900, pr = l.r * .85;
    var bg = ctx.createLinearGradient(0, 0, 0, fy);
    bg.addColorStop(0, "rgba(" + WARM + "," + (.07 * l.a).toFixed(3) + ")"); bg.addColorStop(1, "rgba(" + WARM + "," + (.02 * l.a).toFixed(3) + ")");
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(l.x - 40, 0); ctx.lineTo(l.x + 40, 0); ctx.lineTo(l.x + pr, fy); ctx.lineTo(l.x - pr, fy); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(l.x, fy); ctx.scale(1, .17);
    var pg = ctx.createRadialGradient(0, 0, 0, 0, 0, pr);
    pg.addColorStop(0, "rgba(" + WARM + "," + (.3 * l.a).toFixed(3) + ")"); pg.addColorStop(1, "rgba(" + WARM + ",0)");
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, pr, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // dust in the light
  var MOTES = (function () { var r = seeded(11), m = []; for (var i = 0; i < 70; i++) m.push({ x: r() * 1920, y: r() * 1080, s: .6 + r() * 1.6, v: 6 + r() * 14, ph: r() * 6.28 }); return m; })();
  function drawMotes(l) {
    MOTES.forEach(function (m) {
      var y = (m.y - T / 1000 * m.v) % 1080; if (y < 0) y += 1080;
      var x = m.x + Math.sin(T / 2400 + m.ph) * 18, d = Math.hypot(x - l.x, (y - l.y) * .8) / (l.r * 1.1);
      var a = (1 - clamp(d, 0, 1)) * .55 * l.a; if (a <= .01) return;
      ctx.fillStyle = "rgba(255,230,190," + a.toFixed(3) + ")"; ctx.beginPath(); ctx.arc(x, y, m.s, 0, Math.PI * 2); ctx.fill();
    });
  }
  function text(s, x, y, font, color, align, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align || "center"; ctx.textBaseline = "alphabetic";
    ctx.shadowColor = "rgba(0,0,0,.7)"; ctx.shadowBlur = 18; ctx.fillText(s, x, y); ctx.restore();
  }
  function pool(x, y, rx, a) {
    ctx.save(); ctx.translate(x, y); ctx.scale(1, .26);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, "rgba(" + WARM + "," + (.55 * a).toFixed(3) + ")"); g.addColorStop(.6, "rgba(" + WARM + "," + (.18 * a).toFixed(3) + ")"); g.addColorStop(1, "rgba(" + WARM + ",0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    var b = ctx.createLinearGradient(0, y - 420, 0, y);
    b.addColorStop(0, "rgba(" + WARM + ",0)"); b.addColorStop(1, "rgba(" + WARM + "," + (.12 * a).toFixed(3) + ")");
    ctx.fillStyle = b; ctx.beginPath(); ctx.moveTo(x - 16, y - 420); ctx.lineTo(x + 16, y - 420); ctx.lineTo(x + rx * .8, y); ctx.lineTo(x - rx * .8, y); ctx.closePath(); ctx.fill();
  }
  function chip(s, x, y, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.font = "600 23px Figtree, sans-serif";
    var w = ctx.measureText(s).width + 48, h = 50;
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - w / 2, y - h / 2, w, h, 25); else ctx.rect(x - w / 2, y - h / 2, w, h);
    ctx.fillStyle = "rgba(255,214,160,.07)"; ctx.fill(); ctx.strokeStyle = "rgba(240,233,227,.5)"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#fff3e4"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s, x, y + 1); ctx.restore();
  }
  /* a person in silhouette, feet at (x, y), height h; a thin warm rim where the light catches them */
  function person(x, y, h, pose, a) {
    function shape(dx, dy) {
      var r = h * .075, sh = y - h * .8 + dy, hip = y - h * .46 + dy, X = x + dx;
      ctx.beginPath(); ctx.arc(X, y - h + r + dy, r, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(X - h * .12, sh); ctx.quadraticCurveTo(X, sh - h * .05, X + h * .12, sh);
      ctx.lineTo(X + h * .09, hip); ctx.lineTo(X + h * .08, y + dy); ctx.lineTo(X + h * .025, y + dy); ctx.lineTo(X, hip + h * .08);
      ctx.lineTo(X - h * .025, y + dy); ctx.lineTo(X - h * .08, y + dy); ctx.lineTo(X - h * .09, hip); ctx.closePath(); ctx.fill();
      ctx.lineWidth = h * .055; ctx.lineCap = "round"; ctx.beginPath();
      if (pose === "reach") { ctx.moveTo(X + h * .1, sh + h * .02); ctx.lineTo(X + h * .27, y - h * 1.04 + dy); ctx.moveTo(X - h * .1, sh + h * .02); ctx.lineTo(X - h * .2, y - h * .5 + dy); }
      else if (pose === "book") { ctx.moveTo(X + h * .1, sh + h * .03); ctx.lineTo(X + h * .06, y - h * .55 + dy); ctx.moveTo(X - h * .1, sh + h * .03); ctx.lineTo(X - h * .06, y - h * .55 + dy); }
      else { ctx.moveTo(X + h * .11, sh + h * .03); ctx.lineTo(X + h * .15, y - h * .47 + dy); ctx.moveTo(X - h * .11, sh + h * .03); ctx.lineTo(X - h * .15, y - h * .47 + dy); }
      ctx.stroke();
      if (pose === "book") { ctx.fillRect(X - h * .1, y - h * .62 + dy, h * .2, h * .07); }
    }
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = ctx.strokeStyle = "rgba(255,190,130,.55)"; shape(0, -2.5);
    ctx.fillStyle = ctx.strokeStyle = "#060404"; shape(0, 0); ctx.restore();
  }
  function bust(x, y, s, a) {   // someone in the audience, seen from behind
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
    [["rgba(255,190,130,.5)", -2.5], ["#060404", 0]].forEach(function (c) {
      ctx.fillStyle = c[0]; ctx.beginPath(); ctx.moveTo(-58, 60 + c[1]); ctx.bezierCurveTo(-56, 0 + c[1], -40, -16 + c[1], -16, -20 + c[1]);
      ctx.lineTo(16, -20 + c[1]); ctx.bezierCurveTo(40, -16 + c[1], 56, 0 + c[1], 58, 60 + c[1]); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -52 + c[1], 24, 30, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  /* ---------- each step's picture, drawn from its own clock lt (ms) at opacity al ---------- */
  var DRAW = [
    function vision() {},
    function whyWeExist(lt, al) {
      var x0 = 1280, w = 240, top = 360, fy = 840, open = ease(fade(lt, 300, 1900));
      // the light inside, and the spill across the floor
      var ig = ctx.createLinearGradient(0, top, 0, fy);
      ig.addColorStop(0, "rgba(255,226,170," + (.75 * open * al).toFixed(3) + ")"); ig.addColorStop(1, "rgba(255,190,120," + (.95 * open * al).toFixed(3) + ")");
      ctx.fillStyle = "rgba(14,9,8," + al.toFixed(3) + ")"; ctx.fillRect(x0, top, w, fy - top);
      ctx.fillStyle = ig; ctx.fillRect(x0, top, w, fy - top);
      var sg = ctx.createLinearGradient(0, fy, 0, 1080);
      sg.addColorStop(0, "rgba(255,200,140," + (.42 * open * al).toFixed(3) + ")"); sg.addColorStop(1, "rgba(255,200,140,0)");
      ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(x0, fy); ctx.lineTo(x0 + w, fy); ctx.lineTo(x0 + w + 300 * open, 1080); ctx.lineTo(x0 - 300 * open, 1080); ctx.closePath(); ctx.fill();
      // the door leaf swings in, on its left hinge
      var c = Math.cos(open * 1.35), lw = w * c, persp = 26 * (1 - c);
      ctx.fillStyle = "rgba(38,24,17," + al.toFixed(3) + ")"; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0 + lw, top - persp); ctx.lineTo(x0 + lw, fy + persp); ctx.lineTo(x0, fy); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,207,154," + (.35 * al).toFixed(3) + ")"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "rgba(201,184,154," + (.6 * al).toFixed(3) + ")"; ctx.lineWidth = 6; ctx.strokeRect(x0 - 3, top - 3, w + 6, fy - top + 3);
      // learn · experiment · fail · grow drift out of the doorway and settle around it
      var SPOTS = [[1110, 450], [1700, 430], [1090, 700], [1720, 690]];
      ["learn", "experiment", "fail", "grow"].forEach(function (s, i) {
        var kk = easeOut(fade(lt, 2500 + i * 380, 3500 + i * 380)), sx = x0 + w / 2, sy = 600;
        if (kk <= 0) return;
        var x = lerp(sx, SPOTS[i][0], kk), y = lerp(sy, SPOTS[i][1], kk) - Math.sin(Math.PI * kk) * 40 + Math.sin(T / 900 + i) * 4 * kk;
        text(s, x, y, "italic 400 52px 'Instrument Serif', serif", "#ffcf9a", "center", kk * al);
      });
    },
    function whereWeWork(lt, al) {
      var cx = 1400, cy = 640, k = easeOut(fade(lt, 300, 1200));
      // each ring's name sits at its own place on the ring, so none of them crowd
      var RINGS = [["Bengaluru", 120, -55], ["tier-two towns", 205, -125], ["India", 290, 195], ["international platforms", 375, 70]];
      RINGS.forEach(function (rg, i) {
        var kk = easeOut(fade(lt, 2700 + i * 450, 3600 + i * 450)); if (kk <= 0) return;
        var rx = rg[1] * kk, ry = rx * .36;
        ctx.strokeStyle = "rgba(255,207,154," + ((.6 - i * .1) * al).toFixed(3) + ")"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
        var an = rg[2] * Math.PI / 180, lx = cx + (rg[1] + 14) * Math.cos(an), ly = cy + (rg[1] * .36 + 14) * Math.sin(an) + (Math.sin(an) > 0 ? 20 : -4);
        ctx.fillStyle = "rgba(255,226,180," + (kk * al).toFixed(3) + ")"; ctx.beginPath(); ctx.arc(cx + rx * Math.cos(an), cy + ry * Math.sin(an), 4, 0, Math.PI * 2); ctx.fill();
        text(rg[0], lx, ly, "600 22px Figtree, sans-serif", "#f0e9e3", Math.cos(an) > .3 ? "left" : Math.cos(an) < -.3 ? "right" : "center", easeOut(fade(lt, 3200 + i * 450, 3800 + i * 450)) * al * .92);
      });
      // a wave of light keeps travelling outward once the rings are there
      var wv = ((lt - 5000) % 3200) / 3200;
      if (lt > 5000) { var rx = 375 * wv; ctx.strokeStyle = "rgba(255,226,180," + (.35 * (1 - wv) * al).toFixed(3) + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * .36, 0, 0, Math.PI * 2); ctx.stroke(); }
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60);
      g.addColorStop(0, "rgba(255,236,200," + (k * al).toFixed(3) + ")"); g.addColorStop(.25, "rgba(255,200,140," + (.6 * k * al).toFixed(3) + ")"); g.addColorStop(1, "rgba(255,200,140,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 60, 0, Math.PI * 2); ctx.fill();
      var lk = easeOut(fade(lt, 700, 1500));               // its name above, on a fine line down to it
      ctx.strokeStyle = "rgba(255,226,180," + (.5 * lk * al).toFixed(3) + ")"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx, cy - 14); ctx.lineTo(cx, cy - 170); ctx.stroke();
      text("Our Theatre Studio", cx, cy - 184, "400 42px 'Instrument Serif', serif", "#fff3e4", "center", lk * al);
    },
    function whoWeServe(lt, al) {
      var fy = 820, X = [1150, 1405, 1660], NAMES = ["Artists", "Learners", "Audiences"];
      X.forEach(function (x, i) {
        var kk = easeOut(fade(lt, 600 + i * 500, 1500 + i * 500)); if (kk <= 0) return;
        pool(x, fy, 140, kk * al);
        var up = (1 - kk) * 16;
        if (i === 0) person(x, fy + up, 300, "reach", kk * al);
        else if (i === 1) { person(x - 44, fy + up, 230, "book", kk * al); person(x + 50, fy + up, 205, "stand", kk * al); }
        else { bust(x - 78, fy - 20 + up, .62, kk * al); bust(x, fy - 34 + up, .7, kk * al); bust(x + 78, fy - 20 + up, .62, kk * al); }
        text(NAMES[i], x, fy + 92, "400 40px 'Instrument Serif', serif", "#fff3e4", "center", easeOut(fade(lt, 1000 + i * 500, 1700 + i * 500)) * al);
      });
    },
    function values(lt, al) {
      var cx = 960, cy = 480, rx = 560, ry = 128, NAMES = ["Empathy", "Artistic Rigor & Search", "Community", "Integrity", "Adaptability"];
      var P = NAMES.map(function (n, k) { var a = Math.PI / 2 + k * Math.PI * 2 / 5; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), a]; });
      // the circle, faint, waiting
      ctx.strokeStyle = "rgba(240,233,227," + (.12 * easeOut(fade(lt, 200, 1000)) * al).toFixed(3) + ")"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 10]);
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      // then it joins into one ring of light, through all five
      var join = ease(fade(lt, 6400, 8000));
      if (join > 0) {
        ctx.save(); ctx.shadowColor = "rgba(255,200,140,.9)"; ctx.shadowBlur = 18; ctx.strokeStyle = "rgba(255,214,160," + (.85 * al).toFixed(3) + ")"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI / 2, Math.PI / 2 + join * Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      var glow = easeOut(fade(lt, 7800, 9200));
      if (glow > 0) { ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx); var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(255,200,140," + (.16 * glow * al).toFixed(3) + ")"); g.addColorStop(1, "rgba(255,200,140,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      // back ones first, so the nearer lights sit in front
      P.map(function (p, k) { return [p, k]; }).sort(function (a, b) { return a[0][1] - b[0][1]; }).forEach(function (pk) {
        var p = pk[0], k = pk[1], on = easeOut(fade(lt, 700 + k * 1300, 1500 + k * 1300)), depth = .75 + .25 * (p[1] - (cy - ry)) / (2 * ry);
        ctx.fillStyle = "rgba(240,233,227," + (.3 * al).toFixed(3) + ")"; ctx.beginPath(); ctx.ellipse(p[0], p[1], 7 * depth, 2.4 * depth, 0, 0, Math.PI * 2); ctx.fill();
        if (on <= 0) return;
        pool(p[0], p[1], 120 * depth, on * al);
        text((k + 1) + "  " + NAMES[k], p[0], p[1] - 46 * depth, "400 " + Math.round(36 * depth) + "px 'Instrument Serif', serif", "#fff3e4", "center", on * al);
      });
    }
  ];

  function render() {
    $("bg").style.opacity = (fade(T, 0, 1600) * .9).toFixed(3);
    var since = T - S[step], lt = local(step), fin = from >= 0 && since < OUT;
    // the light glides from where it was to this step's place
    var target = lightFor(step, lt);
    if (Lfrom) { var k = ease(fade(T, Lat, Lat + 1600)); L = { x: lerp(Lfrom.x, target.x, k), y: lerp(Lfrom.y, target.y, k), r: lerp(Lfrom.r, target.r, k), a: lerp(Lfrom.a, target.a, k) }; if (k >= 1) Lfrom = null; }
    else L = target;
    var on0 = fade(T, 200, 1600);
    ctx.clearRect(0, 0, 1920, 1080);
    drawLight({ x: L.x, y: L.y, r: L.r, a: L.a * on0 });
    drawMotes({ x: L.x, y: L.y, r: L.r, a: L.a * on0 });
    panels.forEach(function (p, i) {
      var cur = i === step, out = i === from && fin;
      p.style.visibility = cur || out ? "visible" : "hidden";
      var al = cur ? (from >= 0 ? fade(since, OUT * .45, OUT * .45 + 600) : 1) : out ? 1 - fade(since, 0, OUT * .6) : 0;
      p.style.opacity = al.toFixed(3);
      if (!cur && !out) return;
      var plt = cur ? lt : local(i);
      DRAW[i](plt, al);
      if (cur) parts[i].forEach(function (el) {
        var at = +el.dataset.at, k = easeOut(fade(plt, at, at + 800));
        el.style.opacity = k.toFixed(3);
        el.style.transform = "translateY(" + ((1 - k) * 14).toFixed(1) + "px)";
        el.style.filter = k < 1 ? "blur(" + ((1 - k) * 6).toFixed(2) + "px)" : "";
      });
    });
    cols.forEach(function (c) { var k = +c.dataset.k, kk = step === 4 ? easeOut(fade(lt, 900 + k * 1300, 1700 + k * 1300)) : 0; c.style.opacity = kk.toFixed(3); c.style.transform = "translateY(" + ((1 - kk) * 18).toFixed(1) + "px)"; });
    $("pager").textContent = (step + 1) + " / " + STEPS;
    $("pager").style.opacity = (fade(T, 800, 1600) * .9).toFixed(3);
    var settled = lt >= READY[step];
    $("next").hidden = !(settled && step < STEPS - 1 && stage.classList.contains("play"));
    if (settled && step === STEPS - 1) finished();
  }

  /* ---------- sound: the dark studio's quiet music, and each step's moments ---------- */
  var SND = window.OTC_SOUND || { fx: function () {}, bed: function () {}, cancel: function () {}, load: function () { return Promise.resolve(); } };
  function stepSound(i) {
    SND.cancel();
    if (reduced) return;
    if (i > 0) SND.fx("push", 0, .25);
    if (i === 0) SND.fx("swell", 300, .5);
    if (i === 1) { SND.fx("door", 250, .55, .4); [0, 1, 2, 3].forEach(function (k) { SND.fx("tick", 2500 + k * 380, .2, k % 2 ? .4 : -.1); }); }
    if (i === 2) SND.fx("seed", 2600, .45, .3);
    if (i === 3) [0, 1, 2].forEach(function (k) { SND.fx("land", 600 + k * 500, .32, -.1 + k * .3); });
    if (i === 4) { [0, 1, 2, 3, 4].forEach(function (k) { SND.fx("bell" + (k + 1), 700 + k * 1300, .45, [0, -.5, -.25, .25, .5][k]); }); SND.fx("swell", 6300, .5); SND.fx("unveil", 7700, .4); }
  }

  function tick(now) {
    if (!playing) return;
    T += Math.min(100, now - last); last = now;
    render();
    raf = requestAnimationFrame(tick);
  }
  function run() { playing = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function go(i, settle) {
    Lfrom = { x: L.x, y: L.y, r: L.r, a: L.a }; Lat = T;
    from = step; step = i; S[step] = T; fast = !!settle;
    send({ otc: "step", step: step });
    if (!settle) stepSound(step); else SND.cancel();
    render();
  }
  function next() {
    if (!stage.classList.contains("play")) return;
    if (local(step) < READY[step]) { fast = true; SND.cancel(); render(); return; }   // Next before the step has played out: it settles
    if (step < STEPS - 1) go(step + 1, false);
  }
  function prev() {
    if (!stage.classList.contains("play")) return;
    if (step === 0) { send({ otc: "back" }); return; }
    sentDone = false; go(step - 1, true);
  }
  function resetState() { playing = false; cancelAnimationFrame(raf); T = 0; step = 0; S = [0, 0, 0, 0, 0]; from = -1; fast = false; sentDone = false; Lfrom = null; render(); }
  function enter(at) {
    stage.classList.add("play");
    loaded.then(function () {
      resetState();
      if (at > 0) { step = at; fast = true; T = 1600; }
      if (reduced) { step = STEPS - 1; fast = true; T = 1600; }
      send({ otc: "step", step: step }); run();
      SND.bed(true, 3);
      if (!fast) stepSound(step);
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

  var loaded = Promise.all(Array.prototype.slice.call(document.images).map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); })
    .concat([SND.load(["bed", "push", "swell", "land", "tick", "door", "seed", "unveil", "bell1", "bell2", "bell3", "bell4", "bell5"])])
    .concat(document.fonts ? ["400 76px 'Instrument Serif'", "italic 52px 'Instrument Serif'", "500 27px 'Figtree'", "600 23px 'Figtree'", "700 24px 'Figtree'"].map(function (f) { return document.fonts.load(f).catch(function () {}); }) : []));

  // test hooks: jump to a step and a time within it (ms); read the clock
  window.__seek = function (k, ms) { playing = false; cancelAnimationFrame(raf); step = k; from = -1; fast = false; S = [0, 0, 0, 0, 0]; T = 2000 + ms; S[k] = 2000; Lfrom = null; render(); };
  window.__step = function () { return step; };

  resetState();
  addEventListener("load", function () {
    loaded.then(function () { send({ otc: "ready" }); });
    if (!inDeck && !window.OTC_HOLD) enter(0);
  });
})();
