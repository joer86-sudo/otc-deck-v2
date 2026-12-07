(function () {
  /* The letter, after Start. Master clock = the recording's currentTime, so every time below is
     seconds into Vivek's recording (matches transcript.srt). Falls back to a timer if audio won't play. */
  var END = 161.6;
  var LEAD = 1.2; /* a cue's light starts changing this long before its first word */

  var CUES = [
    /* Vivek comes from far: far away at the back, then closer, then he sits down. */
    { id: "Q00", at: 0, fig: "Q00_vivek_far.png" },
    { id: "Q01", at: 4.84, fig: "Q01_figure.png" },
    { id: "Q02", at: 22.24, fig: "Q02_figure.png" },
    { id: "Q03", at: 30.42, fig: "Q03_figure.png" },
    { id: "Q04", at: 44.26, fig: "Q04_figure.png" },
    /* "We must look for clues..." -> "Change is inevitable. Innovation is essential." */
    { id: "Q05", at: 59.26, beats: [["Q05_searcher.png", 0], ["Q05_fist.png", 67.4]] },
    { id: "Q06", at: 73.16, fig: "Q06_figure_no_arm.png", arm: "Q06_horse_arm.png" },
    { id: "Q07", at: 89.14, fig: "Q07_figure.png" },
    { id: "Q08", at: 99.42, fig: "Q08_figure.png" },
    { id: "Q09", at: 112.7 },  /* the children (kids.js) take the stage from here */
    { id: "Q10", at: 148.26 }
  ];

  /* Q06: glitch on "AI world", cartoon until "our shared humanness", glitch back to the real photo. */
  var GLITCH = [[73.9, 74.6], [81.4, 82.1]], TOON = [74.4, 81.9];

  /* Horse arm: elbow pivot and cigarette tip in frame pixels; swing angle in degrees (0 = at the mouth). */
  var ELBOW = [816, 603], TIP = [917, 525], SWING = 42;

  /* Vivek's words, unedited. [text, seconds into the recording]. */
  var STANZAS = [
    { lines: [["Why look out without looking within?", 1.56]] },
    { lines: [["As a community,", 4.84], ["as a society,", 6.1], ["as a nation.", 7.4]] },
    { lines: [["People come and go.", 10.4], ["Generations change.", 12.92]] },
    { lines: [["What then truly holds us together as a society and as a nation?", 15.86]] },
    { lines: [["What is that lens through which we see ourselves,", 22.24], ["each other, and the world around us?", 26.12]] },
    { peak: true, lines: [["Culture?", 30.42]] },
    { lines: [["And if it is culture,", 32.52], ["then how do we keep it alive so that it can continue to enrich us, guide us?", 34.62]] },
    { lines: [["For that, we must draw from this ancient well in fresh, innovative ways.", 44.26], ["We must allow time-tested wisdom to be reimagined for modern times.", 52.58]] },
    { lines: [["We must look for clues that are embedded in the deep core of our living traditions.", 59.26]] },
    { lines: [["Change is inevitable.", 67.4], ["Innovation is essential.", 70.14]] },
    { lines: [["As we race forward into the AI world, we run the risk of losing the very thing that connects us, our shared humanness.", 73.16], ["Can we afford that risk?", 85.6]] },
    { lines: [["And that is why we urgently need spaces that remind us what it actually feels to be fully alive.", 89.14]] },
    { lines: [["Where can innovation, culture, humanness, and truth meet?", 99.42]] },
    { peak: true, lines: [["In a story told live?", 106.5], ["Yes.", 109.48], ["Theatre.", 111.02]] },
    { lines: [["Theatre is a place that can make space for any culture, any innovation, all things human, and multiple truths.", 112.7], ["Theatre is that place that makes space for us to look within while we look out.", 123.54]] },
    { lines: [["So, in the theatre,", 131.6], ["a moment of shared truth experienced in the physical proximity of a community holds the power to lay strong, compassionate foundations for the future.", 134.7]] },
    { lines: [["While children possess the innate capacity to absorb and embody these human values,", 148.26], ["our youth carry the spark to light the lamp for generations to follow.", 155.58]] }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var stage = $("stage"), scenesEl = $("scenes"), scenesBg = $("scenesBg"), typoEl = $("typo"), caption = $("caption"), voice = $("voice");
  /* Version 2: the letter moves a little faster: the voice, its pauses and the music all play at RATE
     (pitch kept). Every time below stays in the recording's own seconds, so pictures and captions keep step. */
  var RATE = 1; /* back to the original pace of the recording */
  function pace() { voice.defaultPlaybackRate = RATE; voice.playbackRate = RATE; voice.preservesPitch = true; }
  pace(); voice.addEventListener("loadedmetadata", pace); voice.addEventListener("play", pace);
  var hint = $("hint"), replay = $("replay"), smoke = $("smoke"), sctx = smoke.getContext("2d");
  var reduce = false /* the deck plays the same for every viewer (a "reduce motion" setting was skipping content) */;
  var DIR = "media/scenes/";
  var els = [], bgEls = [], armEl = null, active = -1, shown = -1, lineEls = [], swapTimer = 0;
  var running = false, paused = false, useAudio = true, t0 = 0, pausedAt = 0, raf = 0;
  var puffs = [], lastWall = 0;

  /* Loading order (for slow connections): the curtain film comes first. The scene pictures and the
     recording only start loading on "otc:warm", once the film is playing (or its backup has taken over). */
  var deferred = [], warmed = false;
  function img(src, cls) {
    var i = new Image(); i.alt = ""; i.className = cls; i.decoding = "async";
    if (warmed) i.src = DIR + src; else deferred.push([i, DIR + src]);
    return i;
  }
  function warm() {
    if (warmed) return; warmed = true;
    deferred.forEach(function (d) { d[0].src = d[1]; }); deferred = [];
    ["Q06_figure_no_arm_toon.png", "Q06_horse_arm_toon.png"].forEach(function (f) { var i = new Image(); i.src = DIR + f; toonPre.push(i); });
    voice.preload = "auto";
    if (window.fetch && location.protocol !== "file:") {
      fetch(voice.getAttribute("src")).then(function (r) { return r.ok ? r.blob() : null; }).then(function (b) {
        if (b && !running) voice.src = URL.createObjectURL(b);
      }).catch(function () {});
    }
  }
  stage.addEventListener("otc:warm", warm);
  function buildScenes() {
    CUES.forEach(function (c) {
      var s = document.createElement("div"); s.className = "scene"; s.dataset.cue = c.id;
      var d = document.createElement("div"); d.className = "drift";
      /* version 2: the stage picture goes in its own layer at the back, so the type can pass between it and the actors */
      var sb = document.createElement("div"); sb.className = "scene"; sb.dataset.cue = c.id;
      var db = document.createElement("div"); db.className = "drift"; db.appendChild(img(c.id + "_stage.jpg", "bg"));
      sb.appendChild(db); scenesBg.appendChild(sb); bgEls.push(sb);
      if (c.fig) d.appendChild(img(c.fig, "fig"));
      /* beats: figures that change within one scene, each from its time in the recording (0 = scene start) */
      (c.beats || []).forEach(function (b) { var f = img(b[0], "fig beat"); f.dataset.at = b[1]; d.appendChild(f); });
      if (c.arm) { armEl = img(c.arm, "arm swing"); d.appendChild(armEl); }
      s.appendChild(d);
      if (c.kids) s.appendChild(img(c.kids, "kids"));
      scenesEl.appendChild(s); els.push(s);
    });
  }

  function clock() {
    if (useAudio) return voice.currentTime;
    return ((paused ? pausedAt : performance.now()) - t0) / 1000 * RATE;
  }

  /* ---- scenes ---- */
  function cueAt(t) {
    var k = 0;
    for (var i = 0; i < CUES.length; i++) if (t >= CUES[i].at - (i ? LEAD : 0)) k = i;
    return k;
  }
  function setScene(k) {
    if (k === active) return;
    els.forEach(function (el, i) { el.classList.toggle("on", i === k); });
    bgEls.forEach(function (el, i) { el.classList.toggle("on", i === k); });
    active = k;
  }
  function inside(t, r) { return t >= r[0] && t < r[1]; }
  /* Within the current scene, show the latest beat whose time has come. */
  function showBeat(t) {
    if (active < 0) return;
    var beats = els[active].querySelectorAll(".fig.beat"), pick = 0;
    for (var i = 0; i < beats.length; i++) if (Number(beats[i].dataset.at) <= t) pick = i;
    for (var j = 0; j < beats.length; j++) beats[j].classList.toggle("on", j === pick);
  }

  /* ---- Q06: arm swing and smoke ---- */
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function armAngle(t) {
    /* 7 s loop: drag at the mouth, lower the hand, hold (exhale), raise it again */
    var p = ((t - CUES[6].at) % 7 + 7) % 7;
    if (p < 1.6) return 0;
    if (p < 2.8) return SWING * ease((p - 1.6) / 1.2);
    if (p < 5.2) return SWING;
    if (p < 6.4) return SWING * (1 - ease((p - 5.2) / 1.2));
    return 0;
  }
  function tipAt(a) {
    var r = a * Math.PI / 180, dx = TIP[0] - ELBOW[0], dy = TIP[1] - ELBOW[1];
    return [ELBOW[0] + dx * Math.cos(r) - dy * Math.sin(r), ELBOW[1] + dx * Math.sin(r) + dy * Math.cos(r)];
  }
  function puff(x, y, big) {
    puffs.push({ x: x + (Math.random() - .5) * 6, y: y + (Math.random() - .5) * 6,
                 vx: (big ? 46 : 5) + Math.random() * 14, vy: -(big ? 12 : 24) - Math.random() * 12,
                 r: big ? 4 : 3, grow: big ? 11 : 8, life: 0, max: big ? 2.8 : 2.4, a: big ? .06 : .1,
                 wob: Math.random() * 6.28 });
  }
  /* The cartoon look (Q06) is drawn ahead of time (media/scenes/*_toon.png) and swapped in: a live SVG filter
     on the swinging arm redrew every frame and froze slower laptops, holding back the words. */
  var toonOn = false, toonPre = [];
  function setToon(on) {
    if (on === toonOn) return; toonOn = on;
    Array.prototype.forEach.call(els[6].querySelectorAll("img.fig, img.arm"), function (im) {
      if (!im.dataset.plain) { var s = im.getAttribute("src"); if (!s) return; im.dataset.plain = s; im.dataset.toon = s.replace(/\.png$/, "_toon.png"); }
      im.src = on ? im.dataset.toon : im.dataset.plain;
    });
  }
  function drawSmoke(t, dt, inQ6) {
    sctx.clearRect(0, 0, 1920, 1080);
    if (!inQ6) puffs = [];
    if (inQ6 && !reduce) {
      var a = armAngle(t), tip = tipAt(a);
      if (armEl) armEl.style.transform = "rotate(" + a.toFixed(2) + "deg)";
      if (Math.random() < dt * 14) puff(tip[0], tip[1], false);          /* thin curl off the cigarette */
      var p = ((t - CUES[6].at) % 7 + 7) % 7;
      if (p > 2.9 && p < 4.4) for (var n = 0; n < 2; n++) if (Math.random() < dt * 40) puff(878, 512, true); /* exhale from the snout */
    }
    puffs = puffs.filter(function (q) { return q.life < q.max; });
    puffs.forEach(function (q) {
      q.life += dt; q.x += (q.vx + Math.sin(q.wob + q.life * 2.4) * 9) * dt; q.y += q.vy * dt; q.vx *= 1 - dt * .4;
      var r = q.r + q.grow * q.life, f = 1 - q.life / q.max;
      var g = sctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
      g.addColorStop(0, "rgba(236,222,200," + (q.a * f).toFixed(3) + ")");
      g.addColorStop(1, "rgba(236,222,200,0)");
      sctx.fillStyle = g; sctx.beginPath(); sctx.arc(q.x, q.y, r, 0, Math.PI * 2); sctx.fill();
    });
  }

  /* ---- captions ----
     Shown at the top, under the lighting bar. Each line is split into meaningful sets (at commas, question
     marks, and before words like "and"/"that" in long lines); each set appears as it is spoken, its words
     rippling in. Set times are interpolated by character position within the spoken span from the SRT. */
  var SEGS = [[1.56, 3.72], [4.84, 8.56], [10.4, 11.58], [12.92, 14.3], [15.86, 20.16], [20.22, 20.6], [22.24, 25.1], [26.12, 28.72], [30.42, 30.9], [32.52, 33.78], [34.62, 40.0], [40.06, 42.32], [44.26, 49.34], [50.02, 51.02], [52.58, 57.06], [57.12, 57.98], [59.26, 63.82], [63.9, 65.1], [67.4, 68.94], [70.14, 71.64], [73.16, 75.88], [76.98, 80.74], [82.08, 83.76], [85.6, 86.98], [89.14, 94.28], [94.32, 97.14], [99.42, 104.36], [106.5, 107.94], [109.48, 110.0], [111.02, 111.5], [112.7, 116.58], [117.38, 122.08], [123.54, 127.42], [127.48, 129.5], [131.6, 133.52], [134.7, 138.68], [138.84, 143.6], [143.78, 146.52], [148.26, 152.46], [152.62, 154.54], [155.58, 160.5], [160.56, 161.08]]; /* [start, end] of every subtitle in transcript.srt */
  var BREAKS = { and: 1, that: 1, to: 1, which: 1, while: 1, so: 1, in: 1, of: 1, for: 1, through: 1, we: 1, our: 1, the: 1 };
  var PAGES = [];

  function splitSets(text) {
    var sets = text.split(/(?<=[,;:?!.])\s+/);
    for (var i = 0; i < sets.length; i++) {
      var w = sets[i].split(" ");
      if (sets[i].length <= 46 || w.length < 7) continue;
      var mid = w.length / 2, best = -1;
      for (var j = 3; j <= w.length - 3; j++) {
        if (BREAKS[w[j].toLowerCase()] && (best < 0 || Math.abs(j - mid) < Math.abs(best - mid))) best = j;
      }
      if (best < 0) best = Math.round(mid);
      sets.splice(i, 1, w.slice(0, best).join(" "), w.slice(best).join(" "));
      i--;
    }
    return sets;
  }
  function spokenEnd(start, next) {
    var e = start;
    SEGS.forEach(function (g) { if (g[0] >= start - .02 && g[0] < next - .02) e = Math.max(e, g[1]); });
    return Math.min(e > start ? e : start + 1.2, next - .1);
  }
  /* Pages: lines of a stanza share the screen while they stay short; long thoughts get a page each. */
  function buildPages() {
    var flat = [];
    STANZAS.forEach(function (s, si) { s.lines.forEach(function (l, li) { flat.push({ s: s, si: si, last: li === s.lines.length - 1, text: l[0], at: l[1] }); }); });
    flat.forEach(function (l, i) {
      var next = i + 1 < flat.length ? flat[i + 1].at : END, end = spokenEnd(l.at, next), total = l.text.length, before = 0;
      l.end = end;
      l.sets = splitSets(l.text).map(function (t) {
        var at = l.at + (end - l.at) * (before / total); before += t.length + 1; return { text: t, at: at };
      });
      var page = PAGES[PAGES.length - 1];
      var prev = page && page.lines[page.lines.length - 1];
      var continues = prev && /,$/.test(prev.text) && page.chars + l.text.length <= 100; /* keep a sentence together */
      var fits = page && page.si === l.si && page.lines.length < 3 && (page.chars + l.text.length <= 64 || continues);
      if (!fits) { page = { si: l.si, s: l.s, at: l.at, chars: 0, lines: [] }; PAGES.push(page); }
      page.lines.push(l); page.chars += l.text.length;
    });
  }
  function sizeFor(chars) { return chars <= 26 ? "xl" : chars <= 64 ? "lg" : chars <= 110 ? "md" : "sm"; }

  function buildCaption(k) {
    var pg = PAGES[k];
    caption.className = "caption " + sizeFor(pg.chars) + (pg.s.peak ? " peak" : "") + (pg.s.head ? " head" : "");
    caption.replaceChildren(); lineEls = [];
    pg.lines.forEach(function (l) {
      var p = document.createElement("p"); p.className = "line" + (pg.s.peak && l.last ? " accent" : "");
      l.sets.forEach(function (set, si) {
        var c = document.createElement("span"); c.className = "set"; c.dataset.at = set.at;
        set.text.split(" ").forEach(function (word, wi) {
          if (wi) c.appendChild(document.createTextNode(" "));
          var w = document.createElement("span"); w.className = "w"; w.style.setProperty("--d", wi); w.textContent = word;
          c.appendChild(w);
        });
        if (si) p.appendChild(document.createTextNode(" "));
        p.appendChild(c); lineEls.push(c);
      });
      caption.appendChild(p);
    });
    if (pg.s.by) {
      var by = document.createElement("p"); by.className = "by set"; by.dataset.at = pg.at + 1.4;
      by.innerHTML = '<span class="w" style="--d:0"></span>'; by.firstChild.textContent = pg.s.by;
      caption.appendChild(by); lineEls.push(by);
    }
  }
  function showCaption(k, instant) {
    shown = k; clearTimeout(swapTimer);
    if (instant || caption.children.length === 0) { buildCaption(k); return; }
    caption.classList.add("out");
    swapTimer = setTimeout(function () { buildCaption(k); }, 420);
  }
  function updateCaption(t) {
    var k = -1;
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i].at - .05 <= t) k = i;
    if (k !== shown && k >= 0) showCaption(k, false);
    lineEls.forEach(function (el) { if (!el.classList.contains("in") && Number(el.dataset.at) <= t) el.classList.add("in"); });
  }

  /* ---- loop ---- */
  function frame() {
    if (!running || paused) return;
    /* particles run on wall time: the audio clock only updates in coarse steps */
    var now = performance.now(), t = clock(), dt = lastWall ? Math.min(.1, (now - lastWall) / 1000) : 0; lastWall = now;
    setScene(cueAt(t));
    showBeat(t);
    var q6 = els[6];
    var inQ6 = active === 6;
    var gl = inQ6 && !reduce && GLITCH.some(function (r) { return inside(t, r); });
    q6.classList.toggle("glitch", gl); bgEls[6].classList.toggle("glitch", gl);
    setToon(inQ6 && !reduce && inside(t, TOON));
    drawSmoke(t, dt, inQ6);
    if (window.OTC.kids) window.OTC.kids.update(t, active);
    window.OTC.typo.update(t);
    if (t >= END || (useAudio && voice.ended)) { finish(); return; }
    raf = requestAnimationFrame(frame);
  }

  function begin() {
    running = true; paused = false; lastWall = 0; puffs = [];
    stage.classList.remove("done", "paused");
    setScene(0);
    voice.currentTime = 0;
    var p = voice.play();
    var go = function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    if (p && p.then) {
      p.then(function () { useAudio = true; go(); },
             function () { useAudio = false; t0 = performance.now(); go(); });
    } else { useAudio = true; go(); }
  }

  function finish() {
    running = false; cancelAnimationFrame(raf);
    window.OTC.typo.update(END);
    stage.classList.add("done");
    replay.hidden = false;
    stage.dispatchEvent(new CustomEvent("otc:done"));
  }

  function togglePause() {
    if (!running) return;
    paused = !paused;
    stage.classList.toggle("paused", paused);
    hint.textContent = paused ? "Paused - click to resume" : "Click to pause";
    if (useAudio) { if (paused) voice.pause(); else voice.play(); }
    else if (paused) { pausedAt = performance.now(); } else { t0 += performance.now() - pausedAt; }
    if (!paused) { lastWall = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
  }

  /* Stop everything and clear the stage back to before Start. */
  function stop() {
    cancelAnimationFrame(raf); voice.pause(); clearTimeout(swapTimer);
    running = false; paused = false;
    stage.classList.remove("done", "paused"); hint.textContent = "Click to pause";
    replay.hidden = true; active = -1; shown = -1; lineEls = []; puffs = [];
    els.concat(bgEls).forEach(function (el) { el.classList.remove("on", "glitch", "toon"); }); setToon(false);
    window.OTC.typo.reset();
    caption.replaceChildren(); caption.className = "caption";
    sctx.clearRect(0, 0, 1920, 1080);
    if (window.OTC.kids) window.OTC.kids.reset();
  }
  function restart() { stop(); requestAnimationFrame(begin); }

  /* Jump to a point in the recording (used by the back/forward arrows). Keeps playing from there. */
  function seekTo(t) {
    cancelAnimationFrame(raf); clearTimeout(swapTimer);
    t = Math.max(0, t);
    shown = -1; lineEls = []; puffs = []; caption.replaceChildren(); caption.className = "caption";
    window.OTC.typo.reset();
    if (useAudio) voice.currentTime = t; else t0 = performance.now() - t * 1000 / RATE;
    running = true; paused = false;
    stage.classList.remove("done", "paused"); hint.textContent = "Click to pause"; replay.hidden = true;
    if (useAudio) { var p = voice.play(); if (p && p.catch) p.catch(function () {}); }
    lastWall = 0; raf = requestAnimationFrame(frame);
  }
  function cueStart(k) { return k ? CUES[k].at - .15 : 0; }
  /* Forward: next scene. Returns false at the last scene. */
  function next() {
    if (active < 0 || active >= CUES.length - 1) return false;
    seekTo(cueStart(active + 1)); return true;
  }
  /* Back: to the start of this scene, or the previous one if we're already near its start.
     Returns false when there is nothing earlier (the deck then goes back to the red stage). */
  function back() {
    if (active < 0) return false;
    if (clock() - CUES[active].at > 3) { seekTo(cueStart(active)); return true; }
    if (active === 0) return false;
    seekTo(cueStart(active - 1)); return true;
  }

  stage.addEventListener("otc:start", function () { warm(); begin(); });
  replay.addEventListener("click", function (e) { e.stopPropagation(); restart(); });
  stage.addEventListener("click", function (e) { if (!e.target.closest("button")) togglePause(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === " " && running && !(e.target && e.target.tagName === "BUTTON")) { e.preventDefault(); togglePause(); }
  });

  /* Load the recording into memory first, so jumps (arrows, back from slide 2) land exactly even on
     servers that can't seek inside a file. Opened straight from a folder, the plain file is kept. */
  /* (now started in warm(), above) */

  buildScenes();
  buildPages();
  window.OTC.typo.init(typoEl, PAGES, CUES.map(function (c) { return c.at; }), LEAD);
  window.OTC = window.OTC || {};
  window.OTC.show = {
    stop: stop, next: next, back: back,
    atEnd: function () { return active === CUES.length - 1; },
    setPaused: function (p) { if (running && paused !== p) togglePause(); },
    /* arriving backwards from the next slide: jump to the last moments once the recording can seek */
    toEnd: function () {
      var jump = function () { setTimeout(function () { seekTo(END - .8); }, 60); };
      if (voice.readyState >= 1) jump(); else voice.addEventListener("loadedmetadata", jump, { once: true });
    }
  };
})();
