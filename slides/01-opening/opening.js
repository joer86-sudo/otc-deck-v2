(function () {
  /* Opening: title card -> Enter -> curtain film (day, curtains, dark, red spot) -> hold on red -> Start.
     Start dispatches "otc:start" on the stage; the letter and character scenes hook in there. */
  var RED_AT = 5.7;   /* seconds into the film when the red still fades over it */
  var START_AT = 8.2; /* Start button appears once the spot has settled */
  var PRELUDE_AT = 6.6; /* "A letter from Vivek Vijayakumaran" starts to fade up */
  var FILM_FROM = 1.8;  /* skip the still day room at the head of the film (it's already behind the title) */
  var FILM_RATE = 1.25; /* curtains fall a little faster (as in version 1) */
  var DRAPES_AT = 2.9;  /* side-wall drapes follow the back curtain down */
  var DRAPES_OUT = 4.6; /* ...then sink into the black with the room */

  var $ = function (id) { return document.getElementById(id); };
  var stage = $("stage"), film = $("film"), enter = $("enter"), start = $("start"), skip = $("skip");
  var reduce = false /* the deck plays the same for every viewer (a "reduce motion" setting was skipping content) */;
  var entered = false, poll = 0, timers = [];

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  var warmed = false, usingFallback = false, watchdog = 0;
  function warm() { if (warmed) return; warmed = true; stage.dispatchEvent(new CustomEvent("otc:warm")); }

  function showStart() {
    if (!start.hidden) return;
    cancelAnimationFrame(poll);
    stage.classList.add("red-on", "on-stage", "prelude-on");
    skip.hidden = true;
    start.hidden = false;
    requestAnimationFrame(function () { start.classList.add("visible"); start.focus({ preventScroll: true }); });
  }

  function tick() {
    var t = film.currentTime;
    if (t > FILM_FROM + .4) warm();
    if (t >= DRAPES_AT) stage.classList.add("drapes");
    if (t >= DRAPES_OUT) stage.classList.add("drapes-out");
    if (t >= RED_AT) stage.classList.add("red-on");
    if (t >= PRELUDE_AT) stage.classList.add("prelude-on");
    if (t >= START_AT || film.ended) { showStart(); return; }
    poll = requestAnimationFrame(tick);
  }

  /* Same beats in CSS if the video cannot play. */
  function fallback() {
    if (usingFallback) return; usingFallback = true;
    clearTimeout(watchdog); cancelAnimationFrame(poll); try { film.pause(); } catch (x) {}
    warm();
    stage.classList.remove("film-on");
    later(function () { stage.classList.add("fb-dim"); }, 1000);
    later(function () { stage.classList.add("fb-dark"); }, 3700);
    later(function () { stage.classList.add("red-on"); }, 5000);
    later(function () { stage.classList.add("prelude-on"); }, PRELUDE_AT * 1000);
    later(showStart, START_AT * 1000);
  }

  /* Enter before the film has loaded (a slow connection): the button says "Loading…" until the film can
     play through, for up to 8 s; then on (the film, or its CSS version if it is still not there). */
  var waiting = false;
  function enterShow(force) {
    if (entered || waiting) return;
    if (force !== true && !reduce && film.readyState < 4 && film.networkState !== 3) {
      waiting = true; enter.classList.add("loading");
      var label = enter.textContent; enter.textContent = "Loading\u2026";
      var go = function () {
        if (!waiting) return; waiting = false; clearTimeout(cap); film.removeEventListener("canplaythrough", go);
        enter.classList.remove("loading"); enter.textContent = label; enterShow(true);
      };
      var cap = setTimeout(go, 8000);
      film.addEventListener("canplaythrough", go);
      return;
    }
    entered = true;
    stage.classList.add("playing");
    skip.hidden = false;
    if (reduce) { showStart(); return; }
    film.currentTime = FILM_FROM;
    film.playbackRate = FILM_RATE;
    var p = film.play();
    /* if the film has not really started moving within 2 s (still downloading), the CSS version takes over */
    usingFallback = false;
    watchdog = setTimeout(function () { if (film.currentTime < FILM_FROM + .15) fallback(); }, 2000);
    if (p && p.then) {
      p.then(function () { if (usingFallback) { film.pause(); return; } stage.classList.add("film-on"); poll = requestAnimationFrame(tick); }, fallback);
    } else {
      stage.classList.add("film-on"); poll = requestAnimationFrame(tick);
    }
  }

  function begin() {
    if (stage.classList.contains("started")) return;
    stage.classList.add("started");
    stage.dispatchEvent(new CustomEvent("otc:start"));
  }

  /* Back/forward support: rewind to the title card, or return to the red stage from the letter.
     "instant" switches transitions off for a frame so nothing visibly fades on the way back. */
  function instant() {
    stage.classList.add("instant");
    requestAnimationFrame(function () { requestAnimationFrame(function () { stage.classList.remove("instant"); }); });
  }
  function toTitle() {
    instant();
    cancelAnimationFrame(poll); timers.forEach(clearTimeout); timers = []; clearTimeout(watchdog); usingFallback = false;
    film.pause(); try { film.currentTime = 0; } catch (x) {}
    entered = false;
    stage.classList.remove("playing", "film-on", "red-on", "on-stage", "fb-dim", "fb-dark", "started", "prelude-on", "drapes", "drapes-out");
    start.classList.remove("visible"); start.hidden = true; skip.hidden = true;
    enter.focus({ preventScroll: true });
  }
  function toRed() {
    instant();
    stage.classList.remove("started");
    start.focus({ preventScroll: true });
  }
  function skipToRed() { film.pause(); timers.forEach(clearTimeout); clearTimeout(watchdog); warm(); showStart(); }
  /* Straight into the letter, past the title and curtains (arriving backwards from the next slide). */
  function toLetter() {
    instant();
    entered = true; film.pause(); warm();
    stage.classList.add("playing", "red-on", "on-stage", "prelude-on");
    start.hidden = false; start.classList.add("visible"); skip.hidden = true;
    begin();
  }

  window.OTC = window.OTC || {};
  window.OTC.opening = { enter: enterShow, skip: skipToRed, start: begin, toTitle: toTitle, toRed: toRed, toLetter: toLetter };

  enter.addEventListener("click", function (e) { e.stopPropagation(); enterShow(); });
  start.addEventListener("click", function (e) { e.stopPropagation(); begin(); });
  skip.addEventListener("click", function (e) { e.stopPropagation(); skipToRed(); });
  film.addEventListener("error", function () { if (entered && !stage.classList.contains("on-stage")) fallback(); });

  function fit() {
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.setProperty("--k", String(k));
  }
  window.addEventListener("resize", fit);
  fit();
  document.addEventListener("keydown", function (e) {
    if (e.key === "f" || e.key === "F") {
      if (window.OTC.deck && window.OTC.deck.inDeck) { window.OTC.deck.send({ otc: "fullscreen" }); return; }
      try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (x) {}
    }
  });
})();
