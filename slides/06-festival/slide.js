(function () {
  var stage = document.getElementById("stage");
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
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------- the timeline (ms) ----------
     0        inside the TV: the map of India, as slide 05 leaves it
     0.3–3.6  the words come up: Programme 2 · 6 productions · 4 from across India · 2 from Bengaluru
     0.7–7    people walk up and board the four planes; the doors close
     6–10.5   the planes fly to Bengaluru
     10.5–13  they have landed: a pause to read the words and see the map
     13–15.2  the camera drops onto Bengaluru; through a flash onto black, the performance clip
     then     the performance on the studio floor; 10 shows; the festival ask; done (the clip plays on);
              the ask; done */
  var FEST = window.OTC_FEST, MAP_END = FEST ? FEST.MAP_END : 13000, LAND = FEST && FEST.LAND ? FEST.LAND : MAP_END - 2500;   // Vivek: a 2.5 s hold on Bengaluru after the planes land
  var STUDIO = MAP_END + 1200;                    // the studio is on screen from here
  var ASK = 2600, END = STUDIO + 5200;   // the clip plays on (about a minute) after done

  var T = 0, last = 0, raf = 0, playing = false, sentDone = false;
  function show(el, k) { el.style.opacity = k.toFixed(3); el.style.transform = "translateY(" + ((1 - easeOut(k)) * 18).toFixed(1) + "px)"; }
  var mapT = Array.prototype.slice.call(document.querySelectorAll(".t")), stT = Array.prototype.slice.call(document.querySelectorAll(".s"));

  function render() {
    var t = T, ts = t - STUDIO;
    var inMap = ts < 0;
    // ---- the map ----
    var m = inMap && FEST ? FEST.renderMap(t) : null;
    var out = 1 - fade(t, MAP_END - 500, MAP_END);
    mapT.forEach(function (el) { show(el, fade(t, +el.dataset.at, +el.dataset.at + 600) * out); });
    var blr = $("blr");
    if (m) { blr.style.left = m.bx.toFixed(0) + "px"; blr.style.top = (m.by + 62).toFixed(0) + "px"; }
    blr.style.opacity = (inMap ? fade(t, 1000, 1500) * (1 - fade(t, MAP_END, MAP_END + 500)) : 0).toFixed(3);
    // ---- through the flash into the studio ----
    var fl = fade(ts, -500, -100) * (1 - fade(ts, 0, 500));
    $("flash").style.opacity = (fl * .9).toFixed(3);
    $("floorFade").style.opacity = inMap ? 0 : 1; $("leftFade").style.opacity = inMap ? 0 : 1;
    $("crowd").style.opacity = (inMap ? 0 : fade(ts, 900, 2600)).toFixed(3);
    // ---- the studio: the performance fades up on the floor and keeps playing ----
    var w = inMap ? 0 : fade(ts, 300, 1300);
    $("perf").style.opacity = w.toFixed(3);
    sync(V.a, Math.max(0, ts - 300) / 1000 % (V.a.duration || 59.8), !inMap && w > 0, .3);
    $("gl").style.visibility = inMap ? "visible" : "hidden";
    $("stageTxt").style.opacity = inMap ? 0 : 1;
    stT.forEach(function (el) { show(el, fade(ts, +el.dataset.at, +el.dataset.at + 600)); });
    var ask = fade(ts, ASK, ASK + 700);
    $("ask").style.opacity = ask.toFixed(3); $("ask").style.transform = "translateY(" + ((1 - easeOut(ask)) * 18).toFixed(1) + "px)";
    grain();
    if (!festOn && ts >= -450 && playing && !reduced) { festOn = true; SND.mix({ pad: .5, fest: .55 }, 3); }   // the flash: the planes' tune melts away, the festival begins
    if (T >= END) finished();
  }

  // the clips follow the slide's own clock, so pause, resume and seeking stay exact
  var V = { a: $("perf") };
  function sync(v, want, run, tol) {
    if (!run || !playing) { if (!v.paused) v.pause(); if (!playing && Math.abs(v.currentTime - want) > .02) { try { v.currentTime = want; } catch (e) {} } return; }
    if (v.paused) { try { v.currentTime = want; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    else if (Math.abs(v.currentTime - want) > tol) { try { v.currentTime = want; } catch (e) {} }
  }
  // each clip (media/<name>.webm, or .mp4 where WebM will not play) is held in memory, whatever the server
  function videoReady(v) {
    var src = "media/" + v.getAttribute("data-clip") + (v.canPlayType('video/webm; codecs="vp9"') ? ".webm" : ".mp4");
    return fetch(src).then(function (r) { if (!r.ok) throw r; return r.blob(); })
      .then(function (b) { v.src = URL.createObjectURL(b); }, function () { v.src = src; })
      .then(function () { return new Promise(function (res) { v.addEventListener("canplaythrough", res, { once: true }); v.addEventListener("error", res, { once: true }); setTimeout(res, 5000); v.load(); }); });
  }

  // the audience: black silhouettes in two rows, seen from behind, their edges caught by the stage light
  (function crowd() {
    var g = $("crowd").getContext("2d"), r = seeded(23), STAGE_X = 1240;
    function shape(kind, w, hy, rx, ry) {
      g.beginPath();
      g.moveTo(-w - 10, 90); g.bezierCurveTo(-w - 6, 0, -w + 6, -28, -24, -34);
      g.lineTo(-12, -46); g.lineTo(12, -46); g.lineTo(24, -34);
      g.bezierCurveTo(w - 6, -28, w + 6, 0, w + 10, 90); g.closePath();
      g.moveTo(rx, hy); g.ellipse(0, hy, rx, ry, 0, 0, Math.PI * 2);
      if (kind === "bun") { g.moveTo(14, hy - 30); g.arc(0, hy - 32, 14, 0, Math.PI * 2); }
      if (kind === "long") { g.moveTo(-rx - 4, hy); g.bezierCurveTo(-rx - 10, hy + 40, -rx - 6, hy + 70, -30, -30); g.lineTo(30, -30); g.bezierCurveTo(rx + 6, hy + 70, rx + 10, hy + 40, rx + 4, hy); g.closePath(); }
      if (kind === "curly") { g.moveTo(rx + 10, hy - 4); g.ellipse(0, hy - 4, rx + 9, ry + 6, 0, 0, Math.PI * 2); }
      if (kind === "cap") { g.moveTo(-rx - 2, hy - 10); g.ellipse(0, hy - 12, rx + 3, ry - 10, 0, Math.PI, 0); g.lineTo(rx + 22, hy - 8); g.lineTo(rx, hy - 6); g.closePath(); }
    }
    function person(x, base, s, kind, tilt) {
      var w = kind === "child" ? 44 : 62 + r() * 12, hy = kind === "child" ? -78 : -92, rx = 24 + r() * 4, ry = 30 + r() * 3;
      var near = Math.max(0, 1 - Math.abs(x - STAGE_X) / 1000);
      g.save(); g.translate(x, base); g.rotate(tilt); g.scale(s, s);
      // the stage light behind them catches the tops of heads and shoulders: a thin warm edge
      g.save(); g.translate(0, -2.4 / s); shape(kind, w, hy, rx, ry);
      g.fillStyle = "rgba(255, 190, 130, " + (.05 + .32 * near).toFixed(3) + ")"; g.fill(); g.restore();
      shape(kind, w, hy, rx, ry); g.fillStyle = "#020101"; g.fill();
      g.restore();
    }
    var KINDS = ["plain", "bun", "long", "curly", "cap", "plain", "long", "child", "plain", "curly"];
    function row(y, s, gap, x0) {
      for (var x = x0; x < 1990; x += gap * (.85 + r() * .35)) person(x, y + (r() - .5) * 12, s * (.92 + r() * .16), KINDS[Math.floor(r() * KINDS.length)], (r() - .5) * .08);
    }
    row(770, .8, 135, -30);     // further back, against the stage
    row(846, 1.08, 182, 50);    // nearer
    // they sink into the dark at the bottom, so the words below stay clear
    var fd = g.createLinearGradient(0, 790, 0, 880); fd.addColorStop(0, "rgba(0,0,0,0)"); fd.addColorStop(1, "rgba(0,0,0,1)");
    g.globalCompositeOperation = "source-atop"; g.fillStyle = fd; g.fillRect(0, 790, 1920, 290); g.globalCompositeOperation = "source-over";
  })();

  // the TV's grain: fresh every frame, like the tube's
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
  function resetState() { playing = false; cancelAnimationFrame(raf); T = 0; sentDone = false; render(); }
  function enter() {
    stage.classList.add("play");
    loaded.then(function () { resetState(); if (reduced) T = END - 1; run(); sound(); });
  }
  /* ---------- sound: the score (Hamsadhwani): tanpura, bass chenda and a light melam under the map and the planes;
     through the flash, the full chenda melam and the violin. The map's effects sit inside it ----------
     Scheduled from the start on the sound clock, which pauses with the slide. */
  var SND = window.OTC_SOUND || { fx: function () {}, bed: function () {}, load: function () { return Promise.resolve(); } };
  var festOn = false;
  function sound() {
    festOn = false;
    SND.mix(reduced ? { pad: .5, fest: .55 } : { pad: .5, travel: .55 }, reduced ? .5 : 1.5);
    if (reduced) return;
    mapT.forEach(function (el, i) { SND.fx("pop", +el.dataset.at, .15, -.4 + .15 * i); });       // the words and people pop in
    for (var k = 0; k < 4; k++) SND.fx("plane", LAND - 4300 - (3 - k) * 450, .2, [-.6, -.2, .3, .6][k]);  // four little planes
    SND.fx("whoosh", MAP_END - 700, .18);                                                        // the camera drops onto Bengaluru
    SND.fx("burst", STUDIO - 450, .25);                                                           // the flash into the festival
  }
  function leave() { stage.classList.remove("play"); resetState(); }
  function pause() { playing = false; cancelAnimationFrame(raf); V.a.pause(); }
  function resume() { if (stage.classList.contains("play")) run(); }
  function finished() { if (!sentDone) { sentDone = true; send({ otc: "done" }); } }
  function prev() { send({ otc: "back" }); }   // the deck goes back to slide 05's last step

  addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); } });
  window.addEventListener("message", function (e) {
    var m = e.data && e.data.otc;
    if (m === "enter") enter(); else if (m === "leave") leave();
    else if (m === "pause") pause(); else if (m === "resume") resume();
    else if (m === "prev") prev();
  });

  function fit() { stage.style.setProperty("--k", String(Math.min(innerWidth / 1920, innerHeight / 1080))); }
  addEventListener("resize", fit); fit();

  var loaded = Promise.all(Array.prototype.slice.call(document.images).map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); })
    .concat([FEST ? FEST.ready : Promise.resolve()]).concat([videoReady(V.a)]).concat([SND.loadLayers(), SND.load(["pop", "plane", "whoosh", "burst"])])
    .concat(document.fonts ? ["96px 'Instrument Serif'", "italic 96px 'Instrument Serif'", "600 34px 'Figtree'", "700 26px 'Figtree'"].map(function (f) { return document.fonts.load(f).catch(function () {}); }) : []));

  window.__seek = function (ms) { playing = false; cancelAnimationFrame(raf); T = ms; render(); };
  window.__time = function () { return T; };
  window.__marks = { MAP_END: MAP_END, STUDIO: STUDIO, ASK: ASK, END: END };

  resetState();
  addEventListener("load", function () {
    loaded.then(function () { send({ otc: "ready" }); });
    if (!inDeck && !window.OTC_HOLD) enter();
  });
})();
