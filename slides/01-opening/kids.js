(function () {
  /* The five children, Q07 -> Q10. They sit in the front row of the audience (seen from behind), then
     one by one get up, walk onto the stage and strike their poses: theatre handed on to the next generation.
     Pose-to-pose like a shadow-puppet show: 16 key drawings per child, no in-betweens.
     Everything is a pure function of the recording time t, so seeking with the arrows always lands right. */

  var DIR = "media/kids/";
  /* Exported canvas (px), its foot-contact row and centre; stage = scale when standing on the stage. */
  var KIDS = {
    C: { size: 496, floor: 465, stage: .84 },
    A: { size: 620, floor: 577, stage: .785 },
    D: { size: 620, floor: 577, stage: .82 },
    B: { size: 620, floor: 577, stage: .80 },
    E: { size: 620, floor: 577, stage: .81 }
  };
  /* Pose numbers (the drawings, in order) */
  var SIT = 1, RISE1 = 2, RISE2 = 3, STAND = 4, TURN = 9, INVITE1 = 10, INVITE2 = 11, BOW = 13, WOBBLE = 14, HOP = 15, FINAL = 16;
  var WALK = "walk"; /* travelling to the stage (done as hops, see stateAt) */
  var HOPS = 1, CROUCH = .3, LEAP = 260; /* one big leap; share of it spent crouched first; jump height (px) */

  /* Front row: all five huddled together in the middle (feet just below the frame).
     Stage line, left to right: D, A, C (the leader, centre), B, E (the one who goes her own way). */
  var ROW_Y = 1235, FRONT = 1;
  var SEAT = { D: 700, A: 830, C: 960, B: 1090, E: 1220 };
  var SPOT = { D: [540, 994], A: [740, 986], C: [960, 980], B: [1180, 986], E: [1390, 996] };

  /* Keyframes: [time, where ("seat" | "spot"), pose]. Position and scale glide between keyframes;
     the pose holds until the next keyframe (or steps while walking).
     The story: C gets up and plays a little routine, invites the others, and teaches them one by one.
     E, the last to come, won't copy: she does her own move, again and again. In the end each child
     finds their own thing. Times are seconds into Vivek's recording. */
  function getUp(t) { return [[t, "seat", RISE1], [t + .45, "seat", RISE2], [t + .9, "seat", STAND]]; }
  function walkOn(t, dur) { dur = dur * .4; /* one quick leap */ return [[t, "seat", WALK], [t + dur, "spot", TURN], [t + dur + .55, "spot", STAND]]; }
  function move(t, pose, hold) { return [[t, "spot", pose], [t + (hold || .9), "spot", STAND]]; }
  function join(t) { return getUp(t).concat(walkOn(t + 1.4, 3.4)); }
  var REACH = 12, PLAN_RAW = {
    C: [[0, "seat", SIT]].concat(getUp(112.9), walkOn(114.3, 3.5),
      move(118.6, REACH, 1.1), move(120.3, BOW, 1), move(121.9, WOBBLE, 1.1),        /* her routine */
      [[123.4, "spot", INVITE1], [124.4, "spot", INVITE2], [126.0, "spot", STAND]],    /* come on up! */
      move(130.2, REACH), move(132.2, REACH),                                          /* teaches A */
      move(134.6, BOW),                                                                /* new move for A + D */
      move(139.2, WOBBLE, 1.1),                                                        /* new move for all three */
      move(144.6, REACH), [[146.2, "spot", TURN]],                                     /* E goes her own way: watch */
      move(147.9, REACH), [[148.9, "spot", TURN]],                                     /* repeats; E defies again */
      move(149.7, REACH, 1),                                                           /* all together */
      [[151.0, "spot", TURN], [155.6, "spot", INVITE2], [156.6, "spot", FINAL]]),      /* last to find her own */
    A: [[0, "seat", SIT]].concat(join(124.6),
      move(130.9, REACH), move(132.9, REACH), move(135.3, BOW), move(139.9, WOBBLE, 1.1),
      move(145.3, REACH), [[146.4, "spot", TURN]], [[148.9, "spot", TURN]], move(149.7, REACH, 1),
      [[151.0, "spot", TURN], [154.4, "spot", WOBBLE], [155.3, "spot", FINAL]]),
    D: [[0, "seat", SIT]].concat(join(128.8),
      move(135.6, BOW), move(140.1, WOBBLE, 1.1),
      move(145.4, REACH), [[146.5, "spot", TURN]], [[148.9, "spot", TURN]], move(149.7, REACH, 1),
      [[151.0, "spot", TURN], [153.4, "spot", BOW], [154.3, "spot", FINAL]]),
    B: [[0, "seat", SIT]].concat(join(133.4),
      move(140.3, WOBBLE, 1.1),
      move(145.5, REACH), [[146.6, "spot", TURN]], [[148.9, "spot", TURN]], move(149.7, REACH, 1),
      [[151.0, "spot", TURN], [152.4, "spot", HOP], [152.9, "spot", FINAL]]),
    E: [[0, "seat", SIT]].concat(join(138.6),
      [[145.3, "spot", HOP], [145.8, "spot", STAND]],                                  /* everyone reaches; she hops */
      [[148.6, "spot", BOW], [149.4, "spot", STAND]],                                  /* C repeats; she bows */
      [[150.2, "spot", WOBBLE], [151.2, "spot", STAND]],                               /* all together; a new move */
      [[151.9, "spot", FINAL]])                                                        /* first to her own thing */
  };
  /* sort each child's keyframes by time */
  var PLAN = {};
  Object.keys(PLAN_RAW).forEach(function (k) { PLAN[k] = PLAN_RAW[k].slice().sort(function (a, b) { return a[0] - b[0]; }); });

  var layer = document.getElementById("kidsLayer"), els = {};

  function build() {
    Object.keys(KIDS).forEach(function (k) {
      var K = KIDS[k], g = document.createElement("div");
      g.className = "kid"; g.dataset.kid = k;
      g.innerHTML = '<div class="kshadow"></div><img class="krefl" alt=""><img class="kbody" alt="">';
      layer.appendChild(g);
      for (var i = 1; i <= 16; i++) { var pre = new Image(); pre.src = src(k, i); } /* warm the cache */
      els[k] = { g: g, body: g.querySelector(".kbody"), refl: g.querySelector(".krefl"), shadow: g.querySelector(".kshadow"), pose: 0 };
      g.style.width = K.size + "px"; g.style.height = K.size + "px";
      g.style.setProperty("--floor", K.floor + "px"); /* feet line: pivot for breathing and the reflection */
    });
  }
  function src(k, n) { return DIR + k + "_" + (n < 10 ? "0" : "") + n + ".webp"; }

  function place(k, where) {
    return where === "seat" ? [SEAT[k], ROW_Y, FRONT] : [SPOT[k][0], SPOT[k][1], KIDS[k].stage];
  }
  function smooth(x) { return x * x * (3 - 2 * x); }

  /* State of one child at time t: x, y (feet), scale, pose number. */
  function stateAt(k, t) {
    var plan = PLAN[k], i = 0;
    while (i + 1 < plan.length && plan[i + 1][0] <= t) i++;
    var a = plan[i], b = plan[i + 1], pa = place(k, a[1]), pose = a[2];
    var x = pa[0], y = pa[1], s = pa[2], bob = 0, tilt = 0;
    if (b && a[1] !== b[1]) { /* travelling between seat and spot */
      var pb = place(k, b[1]), f = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))), e = smooth(f);
      if (a[2] === WALK) {
        /* No walking: kids bound onto the stage in HOPS joyful jump(s). Each hop: a short crouch on the
           ground (ready!), then a leap that carries them forward in an arc, landing in a crouch again. */
        var hp = f * HOPS, n = Math.min(HOPS - 1, Math.floor(hp)), q = hp - n;
        var air = Math.max(0, (q - CROUCH) / (1 - CROUCH));
        e = (n + smooth(air)) / HOPS;
        pose = air > 0 && air < 1 ? HOP : RISE1;
        bob = Math.sin(air * Math.PI) * LEAP;
        tilt = air > 0 && air < 1 ? (n % 2 ? 2 : -2) : 0;
      }
      x = pa[0] + (pb[0] - pa[0]) * e; y = pa[1] + (pb[1] - pa[1]) * e; s = pa[2] + (pb[2] - pa[2]) * e;
    }
    return { x: x, y: y, s: s, pose: pose, bob: bob, tilt: tilt };
  }

  function update(t, cue) {
    layer.classList.toggle("on", cue >= 7);
    layer.dataset.light = cue >= 10 ? "warm" : cue === 9 ? "blue" : "amber";
    Object.keys(KIDS).forEach(function (k) {
      var K = KIDS[k], e = els[k], st = stateAt(k, t);
      if (st.pose !== e.pose) { e.body.src = e.refl.src = src(k, st.pose); e.pose = st.pose; }
      /* idle breathing, so held poses stay alive */
      var breathe = 1 + Math.sin(t * 2.1 + k.charCodeAt(0)) * .006;
      var cx = K.size / 2;
      e.g.style.transform = "translate(" + (st.x - cx * st.s).toFixed(1) + "px," + (st.y - K.floor * st.s).toFixed(1) + "px) scale(" + st.s.toFixed(4) + ")";
      e.body.style.transform = "translateY(" + (-st.bob).toFixed(1) + "px) rotate(" + st.tilt.toFixed(2) + "deg) scaleY(" + breathe.toFixed(4) + ")";
      e.g.style.zIndex = String(Math.round(st.y)); /* nearer the camera = in front */
      e.g.classList.toggle("onstage", st.y < 1030);
    });
  }

  function reset() { layer.classList.remove("on"); }

  build();
  window.OTC = window.OTC || {};
  window.OTC.kids = { update: update, reset: reset };
})();
