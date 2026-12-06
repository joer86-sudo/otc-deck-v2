(function () {
  /* Version 2: the letter as moving type, not captions.
     Each page of the letter is laid out by hand on the 1920x1080 stage: pieces of Vivek's words (unedited,
     in order) placed across the curtain, each with its own entrance. The type layer sits between the stage
     picture and the actors, so where words cross a figure they pass behind it.

     Piece: [text, x, y, size, align, font, effect, colour]
       align  l = x is the left edge, r = x is the right edge, c = x is the centre
       font   s = serif, i = serif italic, k = small capitals (sans)
       effect rise track drop type scatter zoom focus slam race glitch alive converge echo spread fromL fromR spark
       colour (optional) a = OTC red, w = warm gold
     Times come from the recording: a piece appears when its first word is spoken. */
  var L = [
    /* 0  Q00 Vivek far away, centre (x 930-990, from y 660) */
    [["Why look out", 170, 250, 168, "l", "s", "track"],
     ["without looking within?", 1750, 460, 118, "r", "i", "rise"]],
    /* 1  Q01 Vivek squatting, centre (head from y 540, x 1010-1060): the words stay above him */
    [["As a community,", 150, 210, 58, "l", "k", "fromL"],
     ["as a society,", 520, 300, 100, "l", "i", "rise"],
     ["as a nation.", 900, 385, 130, "l", "s", "drop"]],
    /* 2 */
    [["People come and go.", 960, 210, 120, "c", "s", "scatter"],
     ["Generations change.", 960, 370, 140, "c", "i", "focus", "w"]],
    /* 3 */
    [["What then truly", 160, 200, 58, "l", "k", "fromL"],
     ["holds us together", 150, 262, 160, "l", "s", "rise"],
     ["as a society and as a nation?", 1760, 436, 70, "r", "i", "rise"]],
    /* 4  Q02 woman seated, right (x 1140-1540, from y 600) */
    [["What is that lens", 140, 220, 130, "l", "s", "focus"],
     ["through which we see ourselves,", 150, 400, 64, "l", "i", "rise"],
     ["each other,", 150, 500, 64, "l", "i", "rise"],
     ["and the world around us?", 140, 600, 100, "l", "s", "track"]],
    /* 5  Q03 man (head from y 420): one giant word above him */
    [["Culture?", 960, 110, 300, "c", "i", "zoom", "a"]],
    /* 6  the man leans right: the first lines above him, the rest to his left */
    [["And if it is culture,", 1780, 170, 68, "r", "i", "rise"],
     ["then how do we keep it alive", 1780, 255, 96, "r", "s", "track"],
     ["so that it can continue to enrich us,", 140, 405, 60, "l", "i", "rise"],
     ["guide us?", 140, 490, 140, "l", "i", "drop", "w"]],
    /* 7  Q04 two figures (the creature's head from y 480): words above them */
    [["For that,", 160, 170, 58, "l", "k", "fromL"],
     ["we must draw from this ancient well", 960, 235, 96, "c", "s", "rise"],
     ["in fresh, innovative ways.", 960, 345, 108, "c", "i", "scatter", "w"]],
    /* 8 */
    [["We must allow time-tested wisdom", 160, 190, 92, "l", "s", "type"],
     ["to be reimagined", 1760, 320, 130, "r", "i", "scatter"],
     ["for modern times.", 1760, 470, 52, "r", "k", "spread"]],
    /* 9  Q05 the searcher (head from y 480, x 810-1000) */
    [["We must look for clues", 140, 180, 112, "l", "s", "scatter"],
     ["that are embedded", 150, 320, 64, "l", "i", "rise"],
     ["in the deep core", 1780, 290, 150, "r", "s", "drop"],
     ["of our living traditions.", 1780, 450, 72, "r", "i", "rise", "w"]],
    /* 10 the fist (raised from y 360 at x 1120-1200): both lines to the left of it */
    [["Change is inevitable.", 140, 170, 120, "l", "s", "slam"],
     ["Innovation is essential.", 140, 310, 96, "l", "i", "slam", "a"]],
    /* 11 Q06 the horse (head x 680-900, from y 360): words to the right */
    [["As we race forward", 1780, 180, 120, "r", "s", "race"],
     ["into the AI world,", 1780, 330, 58, "r", "k", "glitch"],
     ["we run the risk of losing", 1780, 440, 64, "r", "i", "rise"],
     ["the very thing that connects us,", 1780, 530, 62, "r", "i", "rise"],
     ["our shared humanness.", 1780, 640, 100, "r", "s", "alive", "w"]],
    /* 12 */
    [["Can we afford that risk?", 1780, 215, 128, "r", "i", "echo"]],
    /* 13 Q07 man lying down: the whole sky is free */
    [["And that is why we urgently need spaces", 960, 190, 84, "c", "s", "rise"],
     ["that remind us what it actually feels", 960, 320, 64, "c", "i", "rise"],
     ["to be fully alive.", 960, 430, 200, "c", "s", "alive", "w"]],
    /* 14 Q08 woman on a crate, right (x 1000-1450), pointing up */
    [["Where can innovation,", 140, 190, 100, "l", "s", "track"],
     ["culture,", 150, 320, 100, "l", "i", "drop"],
     ["humanness,", 150, 430, 100, "l", "i", "drop"],
     ["and truth meet?", 140, 550, 136, "l", "s", "converge", "w"]],
    /* 15 */
    [["In a story told live?", 140, 175, 90, "l", "i", "type"],
     ["Yes.", 150, 285, 120, "l", "s", "slam"],
     ["Theatre.", 130, 410, 250, "l", "s", "zoom", "a"]],
    /* 16 Q09 the children take the stage (heads from about y 560): every line above them */
    [["Theatre is a place", 140, 165, 104, "l", "s", "track"],
     ["that can make space for any culture,", 150, 285, 60, "l", "i", "rise"],
     ["any innovation,", 1780, 250, 76, "r", "s", "scatter"],
     ["all things human,", 1780, 340, 76, "r", "i", "rise"],
     ["and multiple truths.", 960, 420, 100, "c", "s", "echo", "w"]],
    /* 17 */
    [["Theatre is that place", 960, 165, 112, "c", "s", "rise"],
     ["that makes space", 960, 295, 58, "c", "k", "spread"],
     ["for us to look within", 150, 375, 90, "l", "i", "fromR"],
     ["while we look out.", 1770, 455, 90, "r", "i", "fromL", "w"]],
    /* 18 */
    [["So, in the theatre,", 960, 300, 150, "c", "i", "track"]],
    /* 19 */
    [["a moment of shared truth", 140, 165, 100, "l", "s", "rise"],
     ["experienced in the physical proximity", 150, 285, 58, "l", "i", "rise"],
     ["of a community", 1780, 245, 110, "r", "s", "converge"],
     ["holds the power to lay strong,", 1780, 375, 58, "r", "i", "rise"],
     ["compassionate foundations for the future.", 960, 445, 76, "c", "s", "drop", "w"]],
    /* 20 Q10 */
    [["While children possess", 140, 165, 104, "l", "s", "track"],
     ["the innate capacity", 150, 285, 66, "l", "i", "rise"],
     ["to absorb and embody", 1780, 330, 104, "r", "s", "scatter"],
     ["these human values,", 1780, 450, 66, "r", "i", "rise"]],
    /* 21 the last words stay */
    [["our youth carry the spark", 960, 170, 104, "c", "s", "spark"],
     ["to light the lamp", 960, 295, 140, "c", "i", "alive", "w"],
     ["for generations to follow.", 960, 460, 52, "c", "k", "spread"]]
  ];

  var FONT = { s: "s", i: "i", k: "k" };
  var layer = null, pages = [], plan = [], shown = -1, pieces = [];
  var norm = function (s) { return s.replace(/\s+/g, " ").trim(); };

  /* Work out when each piece starts: by its first character's place in the spoken line. */
  function makePlan() {
    plan = pages.map(function (pg, k) {
      var spec = L[k];
      var text = norm(pg.lines.map(function (l) { return l.text; }).join(" "));
      if (!spec || norm(spec.map(function (p) { return p[0]; }).join(" ")) !== text) {
        console.warn("typo: page " + k + " layout does not match the words; using one centred line");
        spec = [[text, 960, 260, text.length > 60 ? 64 : 96, "c", "s", "rise"]];
      }
      /* offsets of each line inside the page text */
      var lines = [], pos = 0;
      pg.lines.forEach(function (l) { var t = norm(l.text); lines.push({ from: pos, len: t.length, at: l.at, end: l.end }); pos += t.length + 1; });
      var off = 0;
      return spec.map(function (p) {
        var ln = lines[0];
        lines.forEach(function (x) { if (off >= x.from) ln = x; });
        var at = ln.at + (ln.end - ln.at) * Math.min(1, (off - ln.from) / Math.max(1, ln.len));
        off += norm(p[0]).length + 1;
        return { text: p[0], x: p[1], y: p[2], size: p[3], align: p[4], font: FONT[p[5]] || "s", fx: p[6], col: p[7] || "", at: at };
      });
    });
  }

  function rnd(seed) { var x = Math.sin(seed * 12.9898) * 43758.5453; return x - Math.floor(x); }

  function buildPiece(p, n) {
    var el = document.createElement("div");
    el.className = "piece f-" + p.font + " fx-" + p.fx + (p.col ? " c-" + p.col : "") + " al-" + p.align;
    el.style.fontSize = p.size + "px";
    el.style.top = p.y + "px";
    if (p.align === "r") el.style.right = (1920 - p.x) + "px"; else el.style.left = p.x + "px";
    var pi = document.createElement("span"); pi.className = "pi";
    var words = p.text.split(" "), ci = 0, total = p.text.replace(/ /g, "").length;
    words.forEach(function (w, wi) {
      if (wi) pi.appendChild(document.createTextNode(" "));
      var wd = document.createElement("span"); wd.className = "wd"; wd.style.setProperty("--w", wi);
      Array.from(w).forEach(function (ch) {
        var c = document.createElement("span"); c.className = "ch"; c.textContent = ch;
        var r1 = rnd(n * 97 + ci + 1), r2 = rnd(n * 131 + ci + 7), r3 = rnd(n * 17 + ci + 3);
        c.style.setProperty("--i", ci);
        c.style.setProperty("--r", r1.toFixed(3));
        c.style.setProperty("--dx", ((r1 - .5) * 260).toFixed(0) + "px");
        c.style.setProperty("--dy", ((r2 - .5) * 200).toFixed(0) + "px");
        c.style.setProperty("--dr", ((r3 - .5) * 70).toFixed(0) + "deg");
        c.style.setProperty("--cx", (ci < total / 2 ? -1 : 1) * (240 + r2 * 120) + "px");
        wd.appendChild(c); ci++;
      });
      pi.appendChild(wd);
    });
    el.style.setProperty("--n", ci);
    el.appendChild(pi);
    return el;
  }

  /* Shrink a piece that would run off the stage. */
  function fit(el, p) {
    var room = p.align === "l" ? 1800 - p.x : p.align === "r" ? p.x - 120 : 2 * Math.min(p.x - 120, 1800 - p.x);
    var w = el.offsetWidth;
    if (w > room) el.style.fontSize = Math.floor(p.size * room / w) + "px";
  }

  function clear(animated) {
    pieces.forEach(function (o) {
      if (animated) { o.el.classList.add("out"); setTimeout(function () { o.el.remove(); }, 900); }
      else o.el.remove();
    });
    pieces = [];
  }

  function showPage(k, animated) {
    clear(animated);
    shown = k;
    if (k < 0) return;
    layer.setAttribute("aria-label", plan[k].map(function (p) { return p.text; }).join(" "));
    plan[k].forEach(function (p, i) {
      var el = buildPiece(p, k * 10 + i);
      layer.appendChild(el); fit(el, p);
      pieces.push({ el: el, at: p.at, text: p.text });
    });
  }

  window.OTC = window.OTC || {};
  window.OTC.typo = {
    init: function (el, pagesIn, cueTimes, lead) {
      layer = el; pages = pagesIn; makePlan();
      /* a page that opens with a new scene takes over when that scene starts to change, not at its first word */
      pages.forEach(function (pg) {
        var opensScene = (cueTimes || []).some(function (c) { return Math.abs(c - pg.at) < .2; });
        pg.showAt = opensScene ? pg.at - (lead || 1.2) : pg.at - .05;
      });
    },
    update: function (t) {
      var k = -1;
      for (var i = 0; i < pages.length; i++) if (pages[i].showAt <= t) k = i;
      if (k !== shown) showPage(k, shown >= 0);
      pieces.forEach(function (o) {
        if (!o.el.classList.contains("in") && o.at <= t) o.el.classList.add("in");
        if (!o.settled && t >= o.at + 3.2) {
          /* at rest the line becomes plain text again: whole words, the font's own spacing */
          o.settled = true; o.el.classList.add("settled");
        }
      });
    },
    plan: function () { return plan; }, pages: function () { return pages; },
    reset: function () { clear(false); shown = -1; if (layer) layer.removeAttribute("aria-label"); }
  };
})();
