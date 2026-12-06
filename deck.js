(function () {
  /* The deck: runs the slides, each in its own frame (OTC_SLIDE_KIT.md), along this map:

       01 opening ──next──▶ the cards (version 2: three cards float in the dark room of 04b; no characters)
       the cards: card 1 ─▶ 08 vision, mission & values ─(forward at end)─▶ back to the cards
                  card 2 ─▶ 07 who are we   ─(forward at end)─▶ back to the cards
                  card 3 ─▶ (stays: moves to the centre, the curtains go up) ─done─▶ 05 funding proposal
                            ─done─▶ 06 festival ─forward─▶ 09 the plan. End.

     - Slide 01 handles its own steps and arrows; it says "next" after its last scene, "prev" from its title.
     - 04-09 take clicks themselves (cards, Next buttons, actions); they step on {otc: "next"/"prev"} and say
       "back" from their first step. Space pauses any slide but 01 (which pauses on its own clicks).
     - Frames load one step ahead, so opening the deck never waits for later slides. */
  var SLIDES = [
    { id: "s1",   src: "slides/01-opening/index.html",          title: "Act 1: the letter", own: true },
    { id: "tbl",  src: "slides/04b-reveal/index.html",          title: "Choose a card" },
    { id: "rev",  src: "slides/04b-reveal/index.html",          title: "The card reveal" },
    { id: "csr",  src: "slides/05-csr-proposal/index.html",     title: "Funding Proposal" },
    { id: "fest", src: "slides/06-festival/index.html",         title: "Programme 2: the Intimate Theatre Festival" },
    { id: "who",  src: "slides/07-who-are-we/index.html",       title: "Who Are We" },
    { id: "fac",  src: "slides/08-vision-mission-values/index.html", title: "Vision, Mission & Values" },
    { id: "plan", src: "slides/09-the-plan/index.html",         title: "The plan" }
  ];
  /* which frames to have loaded while on a slide (one step ahead) */
  var AHEAD = { s1: ["tbl"], tbl: ["who", "fac", "csr"], rev: ["csr"], csr: ["fest"], fest: ["plan"] };
  var SECTION = { "vision-mission-values": "fac", "facilitation-offerings": "fac", "who-are-we": "who", "csr-proposal": "rev" };

  var deck = document.getElementById("deck");
  var prevBtn = document.getElementById("prev"), nextBtn = document.getElementById("next");
  var pausedTag = document.getElementById("pausedTag");
  deck.tabIndex = -1; /* keys come back to the deck when leaving a slide */
  var byId = {}, cur = null, paused = false, finished = false;

  SLIDES.forEach(function (s) {
    var f = document.createElement("iframe");
    f.className = "slide" + (s.passive ? " passive" : "");
    f.title = s.title; f.allow = "autoplay; fullscreen";
    deck.insertBefore(f, prevBtn);
    s.frame = f; s.ready = false; byId[s.id] = s;
  });

  function load(id) { var s = byId[id]; if (s && !s.frame.src) s.frame.src = s.src; }
  function post(id, msg) {
    var s = byId[id], w = s && s.frame.contentWindow;
    if (!w) return;
    if (!s.ready && msg.otc === "enter") { s.queued = msg; return; } /* sent once it says ready */
    w.postMessage(msg, "*");
  }
  function keepFocus(id) {
    if (byId[id].own) { try { byId[id].frame.contentWindow.focus(); } catch (x) {} return; }
    var keep = function () { if (cur === id) deck.focus({ preventScroll: true }); };
    keep(); setTimeout(keep, 150); /* a slide resetting on "leave" can pull focus into its frame */
  }

  /* Show a slide. how: extra fields for its enter message ({card: 3}, {at: "cards"}, {step: 2});
     for slide 01, how = "end" lands on its last scene (coming back from the cards). */
  function go(id, how) {
    if (!byId[id]) return;
    if (cur) { post(cur, { otc: "leave" }); byId[cur].frame.classList.remove("current"); }
    cur = id; paused = false; finished = false; pausedTag.hidden = true;
    atCards = id === "tbl" && !!(how && how.at === "cards"); revealing = false; atThanks = id === "plan" && !!(how && how.step === 5);
    load(id); if (id !== "s1") (AHEAD[id] || []).forEach(load);   /* slide 1 asks for the next one itself ("warm"), so its curtain film loads first */
    byId[id].frame.classList.add("current");
    post(id, how === "end" ? { otc: "end" } : Object.assign({ otc: "enter" }, id === "rev" ? { card: 3 } : {}, how || {}));
    keepFocus(id);
    refresh();
  }
  function cards() { go("tbl", { at: "cards" }); }
  /* Skip (version 2): straight on to the next part. The letter -> the cards; the characters -> the cards laid;
     the reveal -> the proposal; the proposal -> the festival; the festival -> the plan; the plan -> Thank you;
     Vision/Mission/Values and Who Are We -> back to the cards. Hidden where there is nothing to skip. */
  var skipBtn = document.getElementById("skipBtn"), atCards = false, atThanks = false, revealing = false;
  function skip() {
    switch (cur) {
      case "s1": return go("tbl");
      case "tbl": return revealing ? go("csr") : cards();
      case "rev": return go("csr");
      case "csr": return go("fest");
      case "fest": return go("plan");
      case "plan": return go("plan", { step: 5 });
      case "who": case "fac": return cards();
    }
  }
  skipBtn.addEventListener("click", function (e) { e.stopPropagation(); skip(); });

  function forward() {
    switch (cur) {
      case "s1": return post("s1", { otc: "key", key: "next" });
      case "tbl": if (revealing) return go("csr"); return;   /* choose a card */
      case "rev": return go("csr");                     /* skip the reveal */
      case "fest": return go("plan");                   /* the festival clip plays on; forward moves on */
      case "who": case "fac": if (finished) return cards(); break;
    }
    post(cur, { otc: "next" });
  }
  function back() {
    switch (cur) {
      case "s1": return post("s1", { otc: "key", key: "prev" });
      case "tbl": return go("s1", "end");                 /* back to the end of the poem */
      case "rev": return cards();
    }
    post(cur, { otc: "prev" });                          /* from its first step the slide answers "back" */
  }
  function togglePause() {
    if (!cur || byId[cur].own || finished) return;
    paused = !paused; pausedTag.hidden = !paused;
    post(cur, { otc: paused ? "pause" : "resume" });
  }
  function refresh() {
    skipBtn.hidden = cur !== "s1";   /* Skip is only for the letter (the poem); everything after it moves at the presenter's pace */
    prevBtn.hidden = !cur || byId[cur].own;
    nextBtn.hidden = !cur || byId[cur].own || (cur === "tbl" && !revealing) || (cur === "plan" && atThanks);   /* the > shows on every page with a next page */
  }

  window.addEventListener("message", function (e) {
    var s = SLIDES.find(function (x) { return x.frame.contentWindow === e.source; });
    var m = e.data && e.data.otc;
    if (!s || !m) return;
    if (m === "ready") {
      s.ready = true;
      if (s.queued) { var q = s.queued; delete s.queued; if (s.id === cur) post(s.id, q); }
      return;
    }
    if (m === "fullscreen") return toggleFullscreen();
    if (m === "warm") { AHEAD.s1.forEach(load); return; }
    if (s.id !== cur) return;
    if (m === "next" && cur === "s1") go("tbl");
    else if (m === "prev" && cur === "s1") return;      /* nothing before the title */
    else if (m === "choose" && cur === "tbl" && SECTION[e.data.section]) go(SECTION[e.data.section]);
    else if (m === "going" && cur === "tbl") { revealing = true; refresh(); }   /* card 3 chosen: the reveal plays in place */
    else if (m === "back") {
      if (cur === "csr") go("rev");                      /* back from the ask: the card reveal again */
      else if (cur === "fest") go("csr", { step: 2 });   /* back from the festival: Phase 2, settled */
      else if (cur === "who" || cur === "fac") cards();
      else if (cur === "plan") go("fest");
    }
    else if (m === "done") {
      if (cur === "rev" || (cur === "tbl" && e.data.card === 3)) go("csr");                 /* the reveal ends on the daylit studio */
      else if (cur === "csr") go("fest");                /* that ends inside the TV */
      else if (cur !== "s1" && cur !== "tbl") finished = true; /* wait for the presenter's forward */
    }
    else if (m === "step") { if (cur === "plan") { atThanks = e.data.step === 5; refresh(); } keepFocus(cur); }              /* keep the arrow keys with the deck */
  });

  function toggleFullscreen() {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (x) {}
  }
  prevBtn.addEventListener("click", function (e) { e.stopPropagation(); back(); });
  nextBtn.addEventListener("click", function (e) { e.stopPropagation(); forward(); });
  deck.addEventListener("click", function (e) { if (!e.target.closest("button")) togglePause(); }); /* only reaches here over passive slides (none now) */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "m" || e.key === "M") { e.preventDefault(); if (menu.hidden) openMenu(); else { closeMenu(); if (paused) togglePause(); keepFocus(cur); } return; }
    if (!menu.hidden) { if (e.key === "Escape") { closeMenu(); if (paused) togglePause(); keepFocus(cur); } return; }   /* the menu has the keys while open */
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); forward(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); back(); }
    else if (e.key === " ") { e.preventDefault(); togglePause(); }
    else if (e.key === "f" || e.key === "F") toggleFullscreen();
  });

  /* ---- Sections menu: a formal contents list; each entry jumps straight to that page ---- */
  var MENU = [
    ["Opening", [["A Letter from Vivek Vijayakumaran", "s1"]]],
    ["Vision, Mission & Values", [["Vision", "fac", { step: 0 }], ["Mission: Why We Exist", "fac", { step: 1 }], ["Mission: Where We Work", "fac", { step: 2 }], ["Mission: Who We Serve", "fac", { step: 3 }], ["Values", "fac", { step: 4 }]]],
    ["Who We Are", [["Our Theatre Collective", "who", { step: 0 }], ["Create", "who", { step: 1 }], ["Curate", "who", { step: 2 }], ["Continue", "who", { step: 3 }], ["Cultivate", "who", { step: 4 }]]],
    ["Funding Proposal", [["The Ask", "csr", { step: 0 }], ["Programme 1 \u00b7 Phase 1: Actor Training", "csr", { step: 1 }], ["Programme 1 \u00b7 Phase 2: Fellowship & Outreach", "csr", { step: 2 }], ["Programme 2: Intimate Theatre Festival", "fest"]]],
    ["Impact & Accountability", [["Why It Matters", "plan", { step: 0 }], ["Social Impact", "plan", { step: 1 }], ["The Budget", "plan", { step: 2 }], ["Governance", "plan", { step: 3 }], ["Reporting", "plan", { step: 4 }], ["Thank You", "plan", { step: 5 }]]]
  ];
  var menu = document.getElementById("menu"), menuBtn = document.getElementById("menuBtn"), lastJump = null;
  MENU.forEach(function (grp) {
    var box = document.createElement("div"), h = document.createElement("h4"), ul = document.createElement("ul");
    h.textContent = grp[0]; box.appendChild(h); box.appendChild(ul);
    grp[1].forEach(function (it) {
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.textContent = it[0]; b._jump = it;
      b.addEventListener("click", function (e) { e.stopPropagation(); lastJump = it; closeMenu(); go(it[1], it[2]); });
      li.appendChild(b); ul.appendChild(li);
    });
    menu.appendChild(box);
  });
  function openMenu() {
    menu.hidden = false; menuBtn.setAttribute("aria-expanded", "true");
    Array.prototype.forEach.call(menu.querySelectorAll("button"), function (b) { b.classList.toggle("here", b._jump === lastJump && b._jump[1] === cur); });
    var first = menu.querySelector("button.here") || menu.querySelector("button"); if (first) first.focus({ preventScroll: true });
    if (cur && !byId[cur].own && !paused) togglePause();         /* hold the slide while choosing */
  }
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function (e) { e.stopPropagation(); if (menu.hidden) openMenu(); else { closeMenu(); if (paused) togglePause(); keepFocus(cur); } });
  menu.addEventListener("click", function (e) { e.stopPropagation(); });
  /* M pressed while a slide's frame has the keys (slide 1, or after clicking a card) opens the menu too */
  SLIDES.forEach(function (sl) {
    sl.frame.addEventListener("load", function () {
      try { sl.frame.contentWindow.document.addEventListener("keydown", function (e) {
        if ((e.key === "m" || e.key === "M") && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); deck.focus({ preventScroll: true }); if (menu.hidden) openMenu(); else closeMenu(); }
      }); } catch (x) {}
    });
  });

  /* Test hooks: which slide is showing, and jump to one. */
  window.__deck = { current: function () { return cur; }, go: go };

  go("s1");
  setTimeout(function () { AHEAD.s1.forEach(load); }, 30000);   /* in any case, after half a minute */
})();
