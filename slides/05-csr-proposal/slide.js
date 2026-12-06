(function () {
  var stage = document.getElementById("stage");
  // OTC_STANDALONE lets a viewer page host the slide directly; the deck never sets it
  var inDeck = window.parent !== window && !window.OTC_STANDALONE;
  function send(msg) {
    var m = Object.assign({ otc: "" }, msg);
    if (inDeck) window.parent.postMessage(m, "*");
    window.dispatchEvent(new CustomEvent("otc-out", { detail: m.otc, data: m }));
  }
  var reduced = false /* the deck plays the same for every viewer (a "reduce motion" setting was skipping content) */;
  function $(id) { return document.getElementById(id); }

  /* ---------- helpers ---------- */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function ease(k) { k = clamp(k, 0, 1); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function easeOut(k) { k = clamp(k, 0, 1); return 1 - Math.pow(1 - k, 3); }
  function fade(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------- steps ----------
     A click-through: each Next ({otc: "next"}, the Next button, or the right arrow) moves on.
       0  the person's studio video: the door opens, sunlight, wind and leaves; the ask blows in
       1  the ask blows away; Programme 1 · Phase 1 blows in
       2  the sheet turns over: Programme 1 · Phase 2
       3  Programme 2: the sheet blows away, the TV changes channel, and the camera goes into it
          (slide 06 carries on from the picture that fills the frame)
     The wind keeps moving under every step (a seamless loop of the video after the gust).
     The slide sends {otc: "step", step} as each begins, and `done` once the last has settled. */
  var STEPS = 4, step = 0, S = [0, 0, 0, 0];
  var DIVE = 3400, READY = [5600, 6400, 1800, DIVE];
  var T = 0, last = 0, raf = 0, playing = false, sentDone = false;
  function tau(k) { return step >= k ? T - S[k] : -1; }
  // going back (the left arrow, or {otc: "prev"}): the step we leave plays out in reverse
  var BACK = { at: -1, from: -1, roll: 0 };
  function since() { return T - BACK.at; }

  /* ---------- the sheets: blown in through the door, blown away across the room ---------- */
  var DOOR_PT = { x: 1600, y: 440 };
  function place(el, cx, cy, sc, rx, ry, rz, op) {
    el.style.opacity = op.toFixed(3);
    el.style.transform = "translate(" + (cx - 960).toFixed(1) + "px," + (cy - 540).toFixed(1) + "px) scale(" + sc.toFixed(4) + ") perspective(1800px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg)";
  }
  function blowIn(el, k, to) {   // k 0..1 along the flight; to = {x, y, s, rz}
    var e = easeOut(k), fl = (1 - e) * (1 - e), s = T / 1000;
    place(el, lerp(DOOR_PT.x, to.x, e), lerp(DOOR_PT.y, to.y, e) - Math.sin(Math.PI * e) * 140, lerp(.14 * to.s, to.s, e),
      fl * 38 * Math.sin(s * 7.5), fl * -55 * Math.sin(s * 5.2 + 1), lerp(-24, to.rz, e), k > 0 ? Math.min(1, k * 6) : 0);
  }
  function blowAway(el, k, from) {
    var e = ease(k), fl = e, s = T / 1000;
    place(el, lerp(from.x, -520, e), lerp(from.y, 260, e) - Math.sin(Math.PI * e) * 120, lerp(from.s, .35, e),
      fl * 40 * Math.sin(s * 8), fl * 60 * Math.sin(s * 6 + 2), lerp(from.rz, -48, e), 1 - fade(k, .75, 1));
  }
  // the ask sits left of the door (x 1520-1660), so the open door and the wind through it stay in view
  var BIG = { x: 850, y: 530, s: .86, rz: -1.2 }, LEFT = { x: 668, y: 520, s: .86, rz: -1 };
  var TV_IN = 1200, CH_AT = 300;   // the TV starts rolling in 1.2 s into Phase 1; changes channel 0.3 s into Phase 2

  /* ---------- the person's video: the intro (door, gust: 4.75 s), then the wind loop ----------
     The loop's first frame follows the intro's last, so the hand-over is seamless. The clips follow
     the slide's own clock, so pause, resume and seeking stay exact. */
  var V = { intro: $("intro"), loop: $("loopv"), tv1: $("tv1"), tv2: $("tv2") };
  var VSTART = 300, INTRO = 114 / 24, LOOP = 52 / 24, RATE = .85;
  V.loop.playbackRate = RATE;
  function sync(v, want, run, tol) {
    if (!run || !playing) { if (!v.paused) v.pause(); if (!playing && Math.abs(v.currentTime - want) > .02) { try { v.currentTime = want; } catch (e) {} } return; }
    if (v.paused) { try { v.currentTime = want; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    else if (Math.abs(v.currentTime - want) > tol) { try { v.currentTime = want; } catch (e) {} }
  }

  function render() {
    var vt = (T - VSTART) / 1000;
    var onLoop = vt >= INTRO;
    V.intro.style.opacity = vt < INTRO + .15 ? 1 : 0;
    V.loop.style.opacity = vt >= INTRO - .3 ? 1 : 0;
    sync(V.intro, clamp(vt, 0, INTRO - .01), vt >= 0 && !onLoop, .2);
    var lw = onLoop ? ((vt - INTRO) * RATE) % LOOP : 0;
    sync(V.loop, lw, onLoop, .35);
    V.loop.playbackRate = RATE;
    // 0: the ask blows in through the door once it is open
    var t0 = tau(0), t1 = tau(1), t2 = tau(2);
    if (step === 0 && BACK.from === 1) blowAway($("askFly"), 1 - fade(since(), 200, 1300), BIG);
    else if (step === 0) blowIn($("askFly"), fade(t0, 2700, 5500), BIG);
    else blowAway($("askFly"), fade(t1, 0, 1300), BIG);
    // 1: Phase 1 blows in; 2: the sheet turns over to Phase 2
    if (step === 0 && BACK.from === 1) blowAway($("p1Fly"), fade(since(), 0, 1100), LEFT);
    else if (step === 0) $("p1Fly").style.opacity = 0;
    else if (step === 1) blowIn($("p1Fly"), fade(t1, 500, 3300), LEFT);
    else if (step === 3) blowAway($("p1Fly"), fade(tau(3), 0, 1000), LEFT);
    else {
      var f = fade(t2, 0, 1400), lift = Math.sin(Math.PI * f);
      place($("p1Fly"), LEFT.x, LEFT.y - lift * 24, LEFT.s * (1 - lift * .05), 0, 0, LEFT.rz, 1);
    }
    var turn = step >= 2 ? 180 * ease(fade(t2, 0, 1400)) : step === 1 && BACK.from === 2 ? 180 * (1 - ease(fade(since(), 0, 1200))) : 0;
    $("p1Turn").style.transform = "rotateY(" + turn.toFixed(2) + "deg)";
    // the TV's clips: clip 1 from just after it switches on; clip 2 from the channel change
    var on = step >= 1 && window.OTC_TV ? t1 - TV_IN - window.OTC_TV.ON_AT - 300 : -1;
    var t3 = tau(3), c1 = (step === 1 || (step === 2 && t2 < CH_AT)) && on >= 0, c2 = (step === 2 && t2 >= CH_AT) || (step === 3 && t3 < 200);
    sync(V.tv1, c1 ? (on / 1000) % (V.tv1.duration || 1e9) : 0, c1, .3);
    sync(V.tv2, c2 ? ((t2 - CH_AT) / 1000) % (V.tv2.duration || 1e9) : 0, c2, .3);
    // the TV: rolled in during Phase 1, it stays; Phase 2 is the next channel
    // (going back to the ask, it rolls back out of the door; back to Phase 1, it changes channel back)
    var roll = step >= 1 ? t1 - TV_IN : BACK.from === 1 ? BACK.roll - since() : -1;
    var chT = step === 3 ? Math.max(0, t3 - 200) : step === 2 ? Math.max(0, t2 - CH_AT) : step === 1 && BACK.from === 2 ? since() : null;
    var ch = step === 3 && t3 >= 200 ? 2 : (step === 2 && t2 >= CH_AT) || step === 3 ? 1 : 0;
    // into the TV: the camera pushes up to the glass; the room swells past the edges; the picture takes the frame
    var push = step === 3 ? fade(t3, 600, 2900) : 0, pk = push * push * (3 - 2 * push);
    if (window.OTC_TV) window.OTC_TV.render({ roll: roll >= 0 ? roll : -1, ch: ch, chT: chT, T: T, push: push });
    var zoom = "scale(" + (1 + .5 * Math.pow(pk, 2)).toFixed(4) + ")", blur = (pk * 6).toFixed(2) + "px";
    [$("loopv"), $("intro"), document.querySelector(".studio")].forEach(function (el) { el.style.transform = push > 0 ? zoom : ""; el.style.filter = push > 0 ? "blur(" + blur + ")" : ""; });
    var into = step === 3 ? fade(t3, 2700, 3150) : 0;
    $("dive").style.opacity = into.toFixed(3);
    $("flash").style.opacity = (step === 3 ? .55 * fade(t3, 2500, 2850) * (1 - fade(t3, 2850, 3350)) : 0).toFixed(3);
    if (into > 0) grain();
    drift();
    // Next appears once the step has settled
    $("next").hidden = !(step < STEPS - 1 && T - S[step] >= READY[step] && stage.classList.contains("play"));
    if (step === STEPS - 1 && T - S[step] >= READY[step]) finished();
  }
  /* ---------- the drift: a few leaves and bougainvillea bracts carried in on the wind ----------
     Each one comes out of the open door (far away, so small), rides one smooth gust across the room
     towards us (so it grows), swaying gently and turning slowly over, and leaves on the left. It is
     drawn behind the TV and in front of the sheets, so with the TV in, it comes from behind the TV.
     Every path is fixed by the slide's clock, so pause and seeking stay exact. */
  var DRIFT = (function () {
    function sprite(draw) { var c = document.createElement("canvas"); c.width = 64; c.height = 64; var g = c.getContext("2d"); g.translate(32, 32); draw(g); return c; }
    var leaf = function (col, vein) { return sprite(function (g) {
      g.beginPath(); g.moveTo(0, -26); g.bezierCurveTo(16, -16, 16, 14, 0, 28); g.bezierCurveTo(-16, 14, -16, -16, 0, -26); g.fillStyle = col; g.fill();
      g.strokeStyle = vein; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -24); g.lineTo(0, 26); g.stroke();
      for (var i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(0, i * 8); g.lineTo(8, i * 8 - 7); g.moveTo(0, i * 8); g.lineTo(-8, i * 8 - 7); g.lineWidth = 1; g.stroke(); } }); };
    var bract = function (col, edge) { return sprite(function (g) {
      for (var k = 0; k < 3; k++) { g.save(); g.rotate(k * 2.1); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(12, -6, 16, -22, 0, -26); g.bezierCurveTo(-16, -22, -12, -6, 0, 0);
        var gr = g.createLinearGradient(0, 0, 0, -26); gr.addColorStop(0, edge); gr.addColorStop(1, col); g.fillStyle = gr; g.globalAlpha = .95; g.fill(); g.restore(); }
      g.fillStyle = "#f6efc8"; g.beginPath(); g.arc(0, 0, 2.6, 0, Math.PI * 2); g.fill(); }); };
    var SPR = [leaf("#4f7d34", "#365a22"), leaf("#6f9a3f", "#4d6f2a"), leaf("#8a8a3a", "#5f5f24"), bract("#d6237a", "#a3155a"), bract("#e04a94", "#b01e66")];
    var r = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(41), P = [];
    var KINDS = [0, 3, 1, 4, 2, 3];                        /* six in all: three leaves, three bracts */
    for (var i = 0; i < KINDS.length; i++) {
      var y0 = 380 + r() * 200;
      P.push({ spr: KINDS[i], period: 8600 + r() * 2400, off: i * 1650 + r() * 500, life: 5600 + r() * 1400,
        p0: [1540 + r() * 70, y0],                         /* in the doorway */
        p1: [1260 - r() * 120, y0 - 90 - r() * 90],        /* the gust lifts it as it comes in */
        p2: [720 - r() * 160, y0 + 90 + r() * 190],        /* then it glides down across the room */
        p3: [-140, 640 + r() * 380],                       /* and out on the left */
        size: (KINDS[i] < 3 ? 40 : 34) + r() * 10, sway: 10 + r() * 12, flip: 1.1 + r() * .9, ph: r() * 6.28 });
    }
    return { SPR: SPR, P: P };
  })();
  function bez(a, b, c, d, u) { var v = 1 - u; return v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * c + u * u * u * d; }
  function bezD(a, b, c, d, u) { var v = 1 - u; return 3 * v * v * (b - a) + 6 * v * u * (c - b) + 3 * u * u * (d - c); }
  var dctx = $("drift").getContext("2d");
  function drift() {
    dctx.clearRect(0, 0, 1920, 1080);
    var on = fade(T, 3000, 4000) * (step === 3 ? 1 - fade(tau(3), 600, 1600) : 1);
    if (on <= 0) return;
    DRIFT.P.forEach(function (p) {
      var t = (T - 3000 + p.off) % p.period;
      if (t < 0 || t > p.life) return;
      var k = t / p.life, u = lerp(k, k * k * (3 - 2 * k), .3), s = t / 1000;   /* eases out of the door and away at the end */
      var x = bez(p.p0[0], p.p1[0], p.p2[0], p.p3[0], u), y = bez(p.p0[1], p.p1[1], p.p2[1], p.p3[1], u);
      var dx = bezD(p.p0[0], p.p1[0], p.p2[0], p.p3[0], u), dy = bezD(p.p0[1], p.p1[1], p.p2[1], p.p3[1], u), len = Math.hypot(dx, dy) || 1;
      var grow = lerp(.4, 1.15, u), sw = Math.sin(s * 2.1 + p.ph) * p.sway * grow;
      x += -dy / len * sw; y += dx / len * sw;             /* a gentle sway across its path */
      var a = on * fade(k, 0, .1) * (1 - fade(k, .88, 1));
      if (a <= 0) return;
      dctx.save(); dctx.globalAlpha = a; dctx.translate(x, y);
      dctx.rotate(Math.atan2(dy, dx) + Math.PI / 2 + .5 * Math.sin(s * 1.2 + p.ph));
      var c = Math.cos(s * p.flip + p.ph); dctx.scale(c * .8 + (c >= 0 ? .2 : -.2), 1);   /* turning slowly over */
      var z = p.size * grow; dctx.drawImage(DRIFT.SPR[p.spr], -z / 2, -z / 2, z, z); dctx.restore();
    });
  }

  // the TV's grain, as in slide 06
  var gc = $("grain").getContext("2d"), gimg = gc.createImageData(480, 270), gr = seeded(5);
  function grain() {
    var d = gimg.data;
    for (var i = 0; i < d.length; i += 4) { var v = gr() * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    gc.putImageData(gimg, 0, 0);
  }

  function tick(now) {
    if (!playing) return;
    T += Math.min(100, now - last); last = now;
    render();
    raf = requestAnimationFrame(tick);
  }
  function run() { playing = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function next() {
    if (!stage.classList.contains("play") || step >= STEPS - 1 || T - S[step] < READY[step]) return;
    step++; S[step] = reduced ? T - 1e6 : T; BACK = { at: -1, from: -1, roll: 0 }; overAsk(false, true);
    send({ otc: "step", step: step });
    stepSound(step);
    render();
  }
  function prev() {
    if (!stage.classList.contains("play")) return;
    if (step === 0) { send({ otc: "back" }); return; }   // the deck goes to the slide before
    var tv = step >= 1 ? Math.min(T - S[1] - TV_IN, window.OTC_TV ? window.OTC_TV.ROLL : 4200) : 0;
    BACK = { at: T, from: step, roll: tv };
    SND.cancel(); SND.mix(MIX[Math.min(step, 2)], 1.5); SND.fx("whoosh", 0, .14, -.2); if (step === 1) SND.fx("rattle", 100, .21, .5); if (step === 2) SND.fx("static", 0, .18, .5);
    step--; S[step] = T - 1e5;                             // the step we return to is shown settled
    if (step === 0) S[0] = T - 1e5;
    send({ otc: "step", step: step });
    render();
  }
  function resetState() {
    if ($("askTurn")) $("askTurn").classList.remove("over");
    BACK = { at: -1, from: -1, roll: 0 };
    playing = false; cancelAnimationFrame(raf); T = 0; step = 0; S = [0, 0, 0, 0]; sentDone = false;
    Object.keys(V).forEach(function (k) { V[k].pause(); try { V[k].currentTime = 0; } catch (e) {} });
    render();
  }

  // {otc: "enter", step: k}: start already settled on step k (the deck coming back from slide 06)
  function enter(at) {
    stage.classList.remove("paused"); stage.classList.add("play");
    loaded.then(function () {
      resetState(); if (reduced) S[0] = -1e6;
      if (at > 0) { step = at; for (var i = 1; i <= at; i++) S[i] = S[i - 1] + READY[i - 1] + 2000; T = S[at] + READY[at] + 1000; }
      send({ otc: "step", step: step }); run();
      SND.mix(MIX[Math.min(step, 2)], at > 0 ? 1.5 : 5);
      if (!at) stepSound(0);
    });
  }
  function leave() { stage.classList.remove("play", "paused"); resetState(); }
  function pause() { stage.classList.add("paused"); playing = false; cancelAnimationFrame(raf); Object.keys(V).forEach(function (k) { V[k].pause(); }); }
  function resume() { stage.classList.remove("paused"); if (stage.classList.contains("play")) run(); }
  /* ---------- sound: the wind and music bed, and each step's effects at their moments ---------- */
  var SND = window.OTC_SOUND || { fx: function () {}, bed: function () {}, cancel: function () {}, load: function () { return Promise.resolve(); } };
  /* the score (Mohanam), kept low so people can read: a soft pad underneath throughout. Each moment has its own
     light layer that comes in for it and melts back out on the next click: the santoor as the door opens and the
     ask arrives; a playful bansuri while the TV rolls in and the people play on it; quiet veena plucks (with the
     violin and a gentle drum) under Phase 2. Going into the TV, a soft patter lands on the festival */
  var MIX = [{ pad: .5, door: .55 }, { pad: .5, song: .3, tv: .55 }, { pad: .5, song: .45, pulse: .3, phase2: .45 }];
  function stepSound(k) {
    SND.cancel();
    if (k < 3) SND.mix(MIX[k], k ? 3.5 : 6);
    if (reduced) return;
    var on = window.OTC_TV ? window.OTC_TV.ON_AT : 4700;
    if (k === 0) {                                        // the door opens, the wind comes in, the ask blows in
      SND.fx("creak", VSTART + 1500, .20, .6); SND.fx("gust", VSTART + 1700, .15, .4); SND.fx("flutter", 2700, .16, .4);
    } else if (k === 1) {                                 // the ask away, Phase 1 in, the TV rolls in and switches on
      SND.fx("whoosh", 0, .14, -.3); SND.fx("flutter", 500, .14, .3);
      SND.fx("rattle", TV_IN, .19, .55); SND.fx("tvon", TV_IN + on, .28, .45); SND.fx("static", TV_IN + on + 250, .11, .45);
    } else if (k === 2) {                                 // the sheet turns over; the TV changes channel
      SND.fx("flip", 0, .24); SND.fx("static", CH_AT, .15, .45);
    } else if (k === 3) {                                 // the sheet blows away; into the TV
      SND.fx("whoosh", 0, .14, -.3); SND.fx("static", 200, .15, .45); SND.fx("dive", 300, .6, .1);
      SND.mix({ pad: .35 }, 2.6);
    }
  }
  function finished() { if (!sentDone) { sentDone = true; send({ otc: "done" }); } }

  $("next").addEventListener("click", next);
  // the ask's last line turns the sheet over to what OTC puts in, and back
  function overAsk(on, quiet) {
    if (!quiet || $("askTurn").classList.contains("over") !== on) { if (!quiet) SND.fx("flip", 0, .36); }
    $("askTurn").classList.toggle("over", on);
  }
  $("schedBtn").addEventListener("click", function (e) { e.stopPropagation(); overAsk(true); $("schedBack").focus({ preventScroll: true }); });
  $("schedBack").addEventListener("click", function (e) { e.stopPropagation(); overAsk(false); $("schedBtn").focus({ preventScroll: true }); });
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

  // each clip (media/<name>.webm, or .mp4 where WebM will not play) is held in memory, so it can be
  // paused, resumed and sought exactly, whatever the server
  function videoReady(v) {
    var src = "media/" + v.getAttribute("data-clip") + (v.getAttribute("data-ext") !== "mp4" && v.canPlayType('video/webm; codecs="vp9"') ? ".webm" : ".mp4");
    return fetch(src).then(function (r) { if (!r.ok) throw r; return r.blob(); })
      .then(function (b) { v.src = URL.createObjectURL(b); }, function () { v.src = src; })
      .then(function () { return new Promise(function (res) { v.addEventListener("canplaythrough", res, { once: true }); v.addEventListener("error", res, { once: true }); setTimeout(res, 5000); v.load(); }); });
  }
  var loaded = Promise.all(Array.prototype.slice.call(document.images).map(function (im) {
    return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
  }).concat(Object.keys(V).map(function (k) { return videoReady(V[k]); }))
    .concat([new Promise(function (res) { var go = function () { window.OTC_TV.ready.then(res); }; if (window.OTC_TV) go(); else addEventListener("otc-tv", go); setTimeout(res, 8000); })])
    .concat([SND.loadLayers(), SND.load(["creak", "gust", "flutter", "whoosh", "flip", "rattle", "tvon", "static", "dive"])])
    .concat(document.fonts ? ["96px 'Instrument Serif'", "italic 38px 'Instrument Serif'", "600 22px 'Figtree'", "500 24px 'Figtree'"].map(function (f) { return document.fonts.load(f).catch(function () {}); }) : []));

  // test hooks for screenshots: jump to a step and a time within it (ms); read the clock
  window.__seek = function (k, ms) {
    playing = false; cancelAnimationFrame(raf);
    step = k; S = [0, 0, 0, 0]; for (var i = 1; i <= k; i++) S[i] = S[i - 1] + READY[i - 1] + 2000; T = S[k] + ms;
    render();
  };
  window.__time = function () { return T; };
  window.__step = function () { return step; };

  resetState();
  addEventListener("load", function () {
    loaded.then(function () { send({ otc: "ready" }); });
    if (!inDeck && !window.OTC_HOLD) enter(0);
  });
})();
