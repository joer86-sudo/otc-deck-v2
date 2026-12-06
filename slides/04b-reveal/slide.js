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

  /* ---------- helpers ---------- */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function ease(k) { k = clamp(k, 0, 1); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function easeOut(k) { k = clamp(k, 0, 1); return 1 - Math.pow(1 - k, 3); }
  function fade(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------- which card was chosen in slide 04 ----------
     The deck says so with {otc: "enter", card: 1|2|3} (or {otc: "card", card: n} first);
     a viewer page can use the link's #1, #2 or #3. Card 3 (Funding Proposal) by default. */
  var TITLES = { 1: "Facilitation Offerings", 2: "Who Are We", 3: "Funding Proposal" };
  // where each chosen card's turned-over face sat on the table in slide 04 (stage px)
  var FROM = { 1: { x: 417.7, y: 501.5, w: 328, h: 484 }, 2: { x: 815.7, y: 497.9, w: 326, h: 480 }, 3: { x: 1201.7, y: 499.1, w: 330, h: 481 } };
  var CARD_W = 330, CARD_H = 481, CENTRE = { x: 960 - CARD_W / 2, y: 540 - CARD_H / 2 };
  var card = +((location.hash.match(/^#([123])$/) || [])[1] || 3);
  function setCard(n) {
    if (!TITLES[n]) return;
    card = n; $("title").textContent = TITLES[n];
    [1, 2, 3].forEach(function (i) { $("tcard" + i).style.visibility = i === n ? "hidden" : "visible"; });
  }
  setCard(card);

  /* ---------- the curtains: heavy black velvet on the back wall and both side walls ----------
     Drawn live in WebGL, in each wall's own perspective (media/room.jpg is the first frame of the
     person's studio video). Each curtain hangs in deep pleats; it is flown up with weight: a slow
     start, a lift, a gentle stop. As it rises the hem lifts in soft scallops and gathers, the lower
     fabric swings and lags, daylight from the room catches the hem, and a soft shadow follows it up
     the wall. Above each wall's top line the fabric is out of sight. Wall corners in stage px. */
  var WALLS = [
    { q: [[487, 190], [1455, 190], [1455, 603], [487, 603]], folds: 21, delay: 0, seed: 1.3 },      // back
    { q: [[0, -96], [487, 190], [487, 603], [0, 735]], folds: 17, delay: 300, seed: 4.1 },           // left
    { q: [[1455, 190], [1920, -83], [1920, 725], [1455, 603]], folds: 17, delay: 150, seed: 7.7 }    // right
  ];
  // the projective map from the unit square (u across, v down) to a wall's four corners, and back
  function squareToQuad(q) {
    var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    var den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
    return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1];
  }
  function inv3(m) {
    var a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5], g = m[6], h = m[7], i = m[8];
    var A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g, det = a * A + b * B + c * C;
    return [A / det, -(b * i - c * h) / det, (b * f - c * e) / det, B / det, (a * i - c * g) / det, -(a * f - c * d) / det, C / det, -(a * h - b * g) / det, (a * e - b * d) / det];
  }
  WALLS.forEach(function (w) {
    var m = inv3(squareToQuad(w.q));
    w.hi = [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];   // column-major for GLSL
    var xs = w.q.map(function (p) { return p[0]; }), ys = w.q.map(function (p) { return p[1]; });
    w.box = [Math.max(0, Math.min.apply(0, xs) - 2), Math.max(0, Math.min.apply(0, ys)), Math.min(1920, Math.max.apply(0, xs) + 2), Math.min(1080, Math.max.apply(0, ys) + 60)];
  });

  var FS = [
    "#version 300 es", "precision highp float;",
    "uniform mat3 Hi; uniform float K, T, F, SEED, LIGHT, DAY; uniform vec2 CARD; out vec4 o;",
    "float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }",
    "float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);",
    "  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }",
    "void main(){",
    "  vec2 sp = vec2(gl_FragCoord.x, 1080. - gl_FragCoord.y);",
    "  vec3 q = Hi * vec3(sp, 1.); vec2 uv = q.xy / q.z;",
    "  if (uv.x < 0. || uv.x > 1. || uv.y < 0. || uv.y > 1.09) discard;",
    "  float move = sin(3.14159 * clamp(K, 0., 1.));",                  // most motion mid-flight
    "  float vf = uv.y + K * 1.12;",                                      // where on the fabric this is
    "  float x = uv.x * F; x += .45 * sin(x * .23 + SEED) + .25 * sin(x * .61 + SEED * 3.) + .12 * sin(vf * 3.1 + x * .4);",
    // pleats: three layers of folds; the lower fabric swings and lags as it moves
    "  float sw = (.18 + .55 * move) * vf * vf * sin(T * 1.6 + x * .45 + SEED) + .35 * sin(x * .31 + SEED * 2.);",
    "  float ph = 6.28318 * x + sw;",
    "  float d = .62 * sin(ph) + .25 * sin(2. * ph + 1.3 + .6 * sin(x * .5 + SEED)) + .13 * sin(3.7 * ph + 2.);",
    "  float dd = .62 * cos(ph) + .5 * cos(2. * ph + 1.3 + .6 * sin(x * .5 + SEED)) + .48 * cos(3.7 * ph + 2.);",
    // the hem: lifted in soft scallops as it rises, following the pleats, fluttering a little
    "  float gather = smoothstep(0., .22, K);",
    "  float sc = pow(.5 + .5 * cos(6.28318 * uv.x * 4.), 2.);",
    "  float hem = 1. - gather * .022 * (1. - sc) + .004 * sin(ph) + .006 * move * sin(T * 2.3 + uv.x * 7. + SEED);",
    "  float edge = hem - vf;",
    "  float fw = max(fwidth(vf), 1e-4) * 1.2;",
    "  if (edge < 0.) {",                                                  // below the hem: its soft shadow on the wall
    "    if (uv.y > 1.) discard;",
    "    float sh = .5 * (1. - smoothstep(0., .07, -edge)) * min(1., K * 10.);",
    "    o = vec4(0., 0., 0., sh); return; }",
    // gathers: soft horizontal folds above the hem while it is lifting
    "  float gb = .6 * gather * (1. - smoothstep(.0, .22, edge));",
    "  float hp = vf * 46. + 2. * sin(x * .7 + SEED) + 3. * (1. - sc);",
    "  float hg = cos(hp) * gb;",
    "  vec3 N = normalize(vec3(-dd * 1.1, -hg * .7, 1.));",
    "  float ao = .18 + .82 * pow(.5 + .5 * d, 1.4) - .25 * gb * (.5 - .5 * sin(hp));",
    // light: the card's glow (screen space), and daylight from below catching the hem as it rises
    "  vec3 Lv = vec3(CARD - sp, 520.); float dist = length(Lv.xy); Lv = normalize(Lv);",
    "  float lc = LIGHT / (1. + dist * dist / 900000.);",
    "  float diff = max(dot(N, Lv), 0.);",
    "  float sheen = pow(1. - abs(N.z), 1.6);",                           // velvet: fold flanks catch the light
    "  vec3 warm = vec3(1., .91, .78);",
    "  vec3 col = vec3(.017, .014, .014) * ao;",
    "  col += warm * lc * (.16 * diff * ao + .5 * sheen * (.3 + .7 * diff));",
    "  float spill = DAY * exp(-edge * 16.) * min(1., K * 6.);",
    "  col += vec3(1., .88, .72) * spill * (.05 * ao + .16 * sheen + .05 * max(-N.y, 0.));",
    "  col += vec3(.035, .03, .028) * smoothstep(.016, .0, edge) * (.4 + .6 * DAY);",          // the weighted hem
    "  col *= .86 + .28 * noise(sp * vec2(.9, .35) + SEED * 31.);",     // the pile of the velvet
    "  col *= 1. - .35 * smoothstep(.06, 0., uv.y);",                    // darker where it meets the top line
    "  float a = smoothstep(0., fw, edge);",
    "  o = vec4(col * a, a);",
    "}"
  ].join("\n");
  var VS = "#version 300 es\nin vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
  var drapesEl = $("drapes"), gl = drapesEl.getContext("webgl2", { premultipliedAlpha: true, antialias: false }), prog = null, U = {}, flat = null;
  if (gl) {
    var sh = function (type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (vs && fs) {
      prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
    }
    if (prog) {
      gl.useProgram(prog);
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ["Hi", "K", "T", "F", "SEED", "LIGHT", "DAY", "CARD"].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.SCISSOR_TEST);
    }
  }
  if (!prog) {   // no WebGL 2: plain black drapes that lift
    var c2 = document.createElement("canvas"); c2.className = "drapes"; c2.width = 1920; c2.height = 1080;
    drapesEl.parentNode.replaceChild(c2, drapesEl); flat = c2.getContext("2d");
  }
  function drawCurtains(rise, cx, cy, light) {   // rise(i): 0 down .. 1 gone, per wall
    if (flat) {
      flat.clearRect(0, 0, 1920, 1080); flat.fillStyle = "#0b0909";
      WALLS.forEach(function (w, i) {
        var k = rise(i); if (k >= 1) return; var q = w.q, f = 1 - k;
        flat.beginPath(); flat.moveTo(q[0][0], q[0][1]); flat.lineTo(q[1][0], q[1][1]);
        flat.lineTo(q[1][0], lerp(q[1][1], q[2][1], f)); flat.lineTo(q[0][0], lerp(q[0][1], q[3][1], f)); flat.fill();
      });
      return;
    }
    gl.viewport(0, 0, 1920, 1080); gl.scissor(0, 0, 1920, 1080); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    WALLS.forEach(function (w, i) {
      var k = rise(i); if (k >= 1) return;
      var b = w.box; gl.scissor(Math.floor(b[0]), Math.floor(1080 - b[3]), Math.ceil(b[2] - b[0]), Math.ceil(b[3] - b[1]));
      gl.uniformMatrix3fv(U.Hi, false, w.hi);
      gl.uniform1f(U.K, k); gl.uniform1f(U.T, t / 1000); gl.uniform1f(U.F, w.folds); gl.uniform1f(U.SEED, w.seed);
      gl.uniform1f(U.LIGHT, light); gl.uniform1f(U.DAY, Math.min(1, k * 3)); gl.uniform2f(U.CARD, cx, cy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
  }
  // the weight of the lift: a slow start, then it travels, and eases to a stop out of sight
  function flyUp(s) { s = clamp(s, 0, 1); var a = Math.pow(s, 2.4), b = Math.pow(1 - s, 1.7); return a / (a + b); }

  /* ---------- dust in the daylight, once the curtains are up ---------- */
  var dust = $("dust").getContext("2d");
  var MOTES = (function () { var r = seeded(5), out = []; for (var i = 0; i < 140; i++) out.push({ x: lerp(380, 1880, r()), y: lerp(160, 1000, r()), s: .6 + 1.6 * r(), sp: .2 + .6 * r(), ph: r() * 6.28, a: .25 + .75 * r() }); return out; })();
  function drawDust(k) {
    dust.clearRect(0, 0, 1920, 1080);
    if (k <= .001) return;
    MOTES.forEach(function (m) {
      var s = t / 1000, x = m.x + Math.sin(s * m.sp + m.ph) * 26 - s * 6 * m.sp, y = m.y + Math.cos(s * m.sp * .7 + m.ph) * 18 - s * 4;
      dust.fillStyle = "rgba(255,244,222," + (k * m.a * .5 * (.6 + .4 * Math.sin(s * 2 + m.ph))).toFixed(3) + ")";
      dust.beginPath(); dust.arc(x, y, m.s, 0, 6.283); dust.fill();
    });
  }

  /* ---------- the energy: rays, a corona and sparks, beamed from the card ---------- */
  var ctx = $("energy").getContext("2d"); ctx.scale(.5, .5);
  var RAYS = (function () { var r = seeded(21), out = []; for (var i = 0; i < 30; i++) out.push({ a: i / 30 * 6.283 + r() * .18, len: .45 + .55 * r(), w: .018 + .04 * r(), al: .45 + .55 * r(), sp: .6 + r(), ph: r() * 6.28 }); return out; })();
  var SPARKS = (function () { var r = seeded(9), out = []; for (var i = 0; i < 90; i++) out.push({ a: r() * 6.283, sp: .18 + .5 * r(), ph: r(), s: .8 + 1.8 * r() }); return out; })();
  function drawEnergy(cx, cy, pw) {
    ctx.clearRect(0, 0, 1920, 1080);
    if (pw <= .001) return;
    ctx.globalCompositeOperation = "lighter";
    var rot = t * .00007;
    RAYS.forEach(function (ry) {
      var L = (240 + 1500 * pw * ry.len) * (.85 + .15 * Math.sin(t * .003 * ry.sp + ry.ph));
      var w = ry.w * (.6 + .4 * Math.min(1, pw)), a = ry.a + rot;
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, L);
      g.addColorStop(0, "rgba(255,242,220," + (.26 * ry.al * Math.min(1, pw)).toFixed(3) + ")"); g.addColorStop(1, "rgba(255,242,220,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a - w) * L, cy + Math.sin(a - w) * L); ctx.lineTo(cx + Math.cos(a + w) * L, cy + Math.sin(a + w) * L);
      ctx.closePath(); ctx.fill();
    });
    var R = 260 + 260 * pw, co = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    co.addColorStop(0, "rgba(255,246,228," + (.55 * Math.min(1, pw)).toFixed(3) + ")"); co.addColorStop(.45, "rgba(255,232,196," + (.18 * Math.min(1, pw)).toFixed(3) + ")"); co.addColorStop(1, "rgba(255,232,196,0)");
    ctx.fillStyle = co; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    var maxR = 900;
    SPARKS.forEach(function (s) {
      var d = ((t / 1000 * s.sp + s.ph) % 1), x = cx + Math.cos(s.a) * (180 + d * maxR), y = cy + Math.sin(s.a) * (180 + d * maxR) * .8;
      ctx.fillStyle = "rgba(255,240,210," + (Math.min(1, pw) * (1 - d) * .9).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(x, y, s.s * (1 + d), 0, 6.283); ctx.fill();
    });
    ctx.globalCompositeOperation = "source-over";
  }

  /* ---------- timeline (ms) ----------
     It opens exactly where slide 04 ends: the table from above, the chosen card turned over.
     The card lifts off the table towards us; the table falls away into the dark; the card flies
     to the centre of the larger space and hovers there, turning gently. It charges with light
     and beams out energy; at the burst the black curtains on the back and side walls roll up and
     the daylit studio is revealed. The card rises and its light fades into the room, leaving the
     studio as the next slide begins it. */
  var LIFT = 300, TABLE_OUT = 700, MOVE = 1100, MOVE_LEN = 1700, ROOM_IN = 1800, HOVER = 2600;
  var CHARGE = 3200, BURST = 5600, VSTART = 5900, ROLL = 6100, ROLL_LEN = 4200, CARD_OUT = 10400, TOTAL = 12400;
  var t = 0, last = 0, raf = 0, playing = false, sentDone = false;

  /* ---------- version 2: the choice ----------
     The slide opens in the dark room, curtains down: three cards float in the light, their names under
     them. Card 3 (Funding Proposal) stays: it turns to its title, moves to the centre and the reveal plays
     on from there (charge, burst, curtains up). Cards 1 and 2 turn over and the deck goes to their section.
     phase: "choose" (waiting), "pick" (card 1 or 2 chosen), "go" (the reveal, from MOVE). */
  var V2 = true;
  stage.classList.add("v2");
  var phase = "choose", tc = 0, pickT = 0, picked = 0, readyOn = false, introFrom = 0;
  var FS = .9, FLOAT = { 1: [520, 480], 2: [960, 480], 3: [1400, 480] };   /* card centres (stage px) and scale */
  var IN = [700, 1150, 1600], IN_LEN = 1300, READY_AT = 2900, PICK_LEN = 1500;
  var SECTIONS = { 1: "vision-mission-values", 2: "who-are-we" }, NAMES = { 1: "Vision, Mission & Values", 2: "Who Are We" };
  function floatPos(i, at) {          /* where a floating card is at time at: a slow bob and sway */
    var s = at / 1000, c = FLOAT[i];
    return { x: c[0], y: c[1] + 10 * Math.sin(s * 1.25 + i * 2.1), r: 1.4 * Math.sin(s * .75 + i * 1.3) };
  }
  function renderChoose() {
    var dimAll = phase === "go" ? ease(fade(t, MOVE - 100, MOVE + 900)) : 0;
    for (var i = 1; i <= 3; i++) {
      var el = $("fc" + i), p = floatPos(i, tc), k = introFrom >= 0 ? easeOut(fade(tc, IN[i - 1] + introFrom, IN[i - 1] + introFrom + IN_LEN)) : 1;
      var y = p.y + (1 - k) * 90, sc = FS, op = k, blur = (1 - k) * 8;
      if (phase === "pick") {
        var q = ease(clamp(pickT / 1100, 0, 1));
        if (i === picked) { sc = lerp(FS, 1.02, q); p.x = lerp(p.x, 960, q); y = lerp(y, 520, q); }
        else { op *= 1 - q; blur += q * 10; sc *= lerp(1, .92, q); }
      }
      if (phase === "go") {
        if (i === 3) op = 0;            /* the flying card has taken its place */
        else { op *= 1 - dimAll; blur += dimAll * 10; sc *= lerp(1, .9, dimAll); y += dimAll * 30; }
      }
      el.style.opacity = op.toFixed(3);
      el.style.filter = blur > .05 ? "blur(" + blur.toFixed(2) + "px)" : "none";
      el.style.transform = "translate(" + (p.x - 174).toFixed(1) + "px," + (y - 252).toFixed(1) + "px) rotate(" + p.r.toFixed(2) + "deg) scale(" + sc.toFixed(4) + ")";
      var lab = introFrom >= 0 ? ease(fade(tc, IN[i - 1] + introFrom + 700, IN[i - 1] + introFrom + 1500)) : 1;
      if (phase === "pick") lab *= 1 - ease(clamp(pickT / 600, 0, 1));
      el.querySelector(".flabel").style.opacity = lab.toFixed(3);
    }
    setReady(phase === "choose" && (introFrom < 0 || tc >= READY_AT + introFrom));
  }
  function setReady(on) {
    if (on === readyOn) return;
    readyOn = on;
    [1, 2, 3].forEach(function (n) { var c = $("fc" + n); c.classList.toggle("ready", on); c.tabIndex = on ? 0 : -1; });
  }
  function pickCard(n) {
    if (!readyOn || phase !== "choose") return;
    setReady(false);
    SND.fx("flip", 0, .5);
    if (n === 3) { startGo(true); send({ otc: "going", card: 3 }); return; }
    phase = "pick"; picked = n; pickT = 0;
    $("fc" + n).classList.add("chosen");
    SND.bed(false, 1.4);
  }
  /* the reveal, from where card 3 floats */
  function startGo(fromFloat) {
    var p = floatPos(3, tc), w = 330 * FS, h = 481 * FS;
    FROM[3] = { x: p.x - w / 2, y: p.y - h / 2, w: w, h: h };
    phase = "go"; setCard(3); t = MOVE - 250; goFlip = fromFloat;
    SND.bed(false, 2.5);
    SND.fx("reveal", 0, .9, 0, (MOVE - 250) / 1000);
  }
  var goFlip = true;
  [1, 2, 3].forEach(function (n) {
    var c = $("fc" + n);
    c.addEventListener("click", function () { pickCard(n); });
    c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pickCard(n); } });
  });
  addEventListener("keydown", function (e) { if (/^[123]$/.test(e.key)) pickCard(+e.key); });

  function render() {
    var from = FROM[card];
    // the table falls away into the dark
    var out = ease(fade(t, TABLE_OUT, TABLE_OUT + 1300));
    $("table").style.opacity = (1 - out).toFixed(3);
    $("table").style.transform = "scale(" + lerp(1, .9, out).toFixed(4) + ")";
    $("table").style.filter = out > 0 ? "blur(" + (out * 6).toFixed(2) + "px)" : "none";
    $("room").style.opacity = V2 ? "1" : ease(fade(t, ROOM_IN, ROOM_IN + 1200)).toFixed(3);
    if (V2) renderChoose();
    if (V2 && phase !== "go") { renderWaiting(); return; }
    // the card lifts towards us, then flies to the centre of the space
    var lift = V2 ? 0 : easeOut(fade(t, LIFT, LIFT + 1200)), mv = ease(fade(t, MOVE, MOVE + MOVE_LEN));
    var s0 = from.w / CARD_W;
    var x = lerp(from.x + from.w / 2, CENTRE.x + CARD_W / 2, mv) - CARD_W / 2;
    var y = lerp(from.y + from.h / 2 - 40 * lift, CENTRE.y + CARD_H / 2, mv) - CARD_H / 2;
    var sc = lerp(lerp(s0, s0 * 1.22, lift), 1, mv);
    // hovering: a slow bob and a gentle turn, easing in
    var h = ease(fade(t, HOVER, HOVER + 900)), tt = (t - HOVER) / 1000;
    y += h * 9 * Math.sin(tt * 2.4);
    var ry = h * 11 * Math.sin(tt * 1.1), rx = h * 4 * Math.sin(tt * 1.7 + 1), rz = lerp(lerp(0, card === 1 ? -4 : card === 2 ? 3 : 5, lift), 0, mv);
    $("fly").style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + sc.toFixed(4) + ")";
    var flipY = V2 && goFlip ? 180 * (1 - ease(fade(t, MOVE - 200, MOVE + 900))) : 0;
    $("tilt").style.transform = "rotateY(" + flipY.toFixed(2) + "deg) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg)";
    $("face").style.boxShadow = "0 2px 3px rgba(0,0,0,.35), 0 " + lerp(18, 60, Math.max(lift * (1 - mv), h * .7)).toFixed(0) + "px " + lerp(30, 90, Math.max(lift, h)).toFixed(0) + "px rgba(0,0,0," + lerp(.35, .55, lift).toFixed(2) + ")";
    // the card charges up and beams out energy; a burst, then it settles to a warm glow
    var charge = ease(fade(t, CHARGE, BURST));
    var burst = t < BURST ? 0 : t < VSTART + 200 ? ease(fade(t, BURST, VSTART + 200)) : 1 - ease(fade(t, VSTART + 200, VSTART + 2400));
    var after = t > VSTART ? .22 : 0;
    var pw = Math.max(charge * (1 + .06 * Math.sin(t * .012)), 0) * (t < VSTART ? 1 : 0) + burst * 1.7 + after * (t > VSTART + 2400 ? 1 : fade(t, VSTART, VSTART + 2400));
    $("charge").style.opacity = clamp(charge * (t < VSTART + 2400 ? 1 : .35) + burst * .5, 0, 1).toFixed(3);
    $("flash").style.opacity = (t < BURST + 150 ? 0 : t < VSTART + 100 ? .85 * ease(fade(t, BURST + 150, VSTART + 100)) : .85 * (1 - ease(fade(t, VSTART + 100, VSTART + 1700)))).toFixed(3);
    // the card rises and its light fades into the room
    var gone = ease(fade(t, CARD_OUT, CARD_OUT + 1500));
    if (gone > 0) {
      y -= gone * 260;
      $("fly").style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + (sc * lerp(1, .8, gone)).toFixed(4) + ")";
    }
    $("fly").style.opacity = (1 - gone).toFixed(3);
    drawEnergy(x + CARD_W / 2, y + CARD_H / 2, pw * (1 - gone));
    // the curtains roll up (back first, then the sides); daylight floods in as the back one rises
    function rise(i) { return flyUp(fade(t, ROLL + WALLS[i].delay, ROLL + WALLS[i].delay + ROLL_LEN)); }
    drawCurtains(rise, x + CARD_W / 2, y + CARD_H / 2, clamp(.25 + charge * 1.1 + burst * 1.2, 0, 2.2) * (1 - gone));
    drawDust(fade(t, ROLL + 1200, ROLL + ROLL_LEN) * (1 - .5 * fade(t, CARD_OUT + 500, TOTAL)));
    var D = .95 * (1 - ease(fade(t, ROLL + 300, ROLL + ROLL_LEN + 400))), L = clamp(charge * .8 + burst * .6, 0, 1) * (1 - gone);
    var cx = (x + CARD_W / 2) / 19.2, cy = (y + CARD_H / 2) / 10.8;
    $("dark").style.background = D <= .001 ? "none" : "radial-gradient(ellipse 34% 46% at " + cx.toFixed(1) + "% " + cy.toFixed(1) + "%, rgba(0,0,0," + (D * (1 - .82 * L)).toFixed(3) + "), rgba(0,0,0," + D.toFixed(3) + ") 100%)";
  }
  /* the dark room while the cards wait: curtains down, a soft pool of light on the cards, dust in it */
  function renderWaiting() {
    $("fly").style.opacity = "0"; drawEnergy(0, 0, 0); $("flash").style.opacity = "0"; $("charge").style.opacity = "0";
    var dim = phase === "pick" ? ease(clamp(pickT / PICK_LEN, 0, 1)) : 0;
    drawCurtains(function () { return 0; }, 960, 500, .32 * (1 - dim));
    drawDust(.32 * (1 - dim));
    var lit = introFrom >= 0 ? ease(fade(tc, introFrom, introFrom + 1800)) : 1;
    var a0 = lerp(.97, .5, lit * (1 - dim)), a1 = lerp(.97, .93, lit) + dim * .07;
    $("dark").style.background = "radial-gradient(ellipse 52% 44% at 50% 52%, rgba(0,0,0," + a0.toFixed(3) + "), rgba(0,0,0," + Math.min(1, a1).toFixed(3) + "))";
    $("blackout").style.opacity = (introFrom >= 0 ? 1 - ease(fade(tc, introFrom, introFrom + 900)) : 0).toFixed(3);
  }
  function tick(now) {
    if (!playing) return;
    var dt = Math.min(100, now - last); last = now;
    if (V2) {
      tc += dt;
      if (phase === "pick") {
        pickT += dt;
        if (pickT >= PICK_LEN) { render(); playing = false; send({ otc: "choose", card: picked, section: SECTIONS[picked], title: NAMES[picked] }); return; }
      }
      if (phase !== "go") { render(); raf = requestAnimationFrame(tick); return; }
    }
    t += dt;
    if (t >= TOTAL) { t = TOTAL; render(); playing = false; finished(); return; }
    render();
    raf = requestAnimationFrame(tick);
  }
  function run() { playing = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
  function resetState() {
    playing = false; cancelAnimationFrame(raf); t = 0; sentDone = false;
    phase = "choose"; tc = 0; pickT = 0; picked = 0; introFrom = 0; goFlip = true;
    [1, 2, 3].forEach(function (n) { $("fc" + n).classList.remove("chosen"); });
    $("blackout").style.opacity = "0";
    render();
  }
  // reduced motion: the daylit studio, still
  function showFinal() { t = TOTAL; render(); }

  /* enter: {} the cards float in out of the dark; {at: "cards"} the cards already there, ready;
     {card: 3} the funding reveal straight away (coming back from the proposal, or from the menu) */
  function enter(n, at) {
    stage.classList.remove("paused"); stage.classList.add("play");
    loaded.then(function () {
      resetState();
      if (n === 3) { introFrom = -1; if (reduced) { phase = "go"; showFinal(); finished(); } else { startGo(false); run(); } return; }
      if (at === "cards" || reduced) introFrom = -1;
      SND.bed(true, at === "cards" ? 1.2 : 3);
      run();
    });
  }
  /* the sound: one scored piece (media/sound/reveal.mp3) timed to these 12.4 s; pausing suspends it with the picture */
  var SND = window.OTC_SOUND || { fx: function () {}, bed: function () {}, load: function () { return Promise.resolve(); } };
  function leave() { stage.classList.remove("play", "paused"); resetState(); }
  function pause() { stage.classList.add("paused"); playing = false; cancelAnimationFrame(raf); }
  function resume() { stage.classList.remove("paused"); if (stage.classList.contains("play") && t < TOTAL && !reduced) run(); }
  function finished() { if (!sentDone) { sentDone = true; send({ otc: "done", card: card, title: TITLES[card] }); } }

  window.addEventListener("message", function (e) {
    var m = e.data && e.data.otc;
    if (m === "enter") enter(e.data.card, e.data.at); else if (m === "leave") leave();
    else if (m === "pause") pause(); else if (m === "resume") resume();
    else if (m === "card") setCard(e.data.card);
  });

  function fit() { stage.style.setProperty("--k", String(Math.min(innerWidth / 1920, innerHeight / 1080))); }
  addEventListener("resize", fit); fit();

  var loaded = Promise.all(Array.prototype.slice.call(document.images).map(function (im) {
    return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
  }).concat(document.fonts ? [document.fonts.load("54px 'Instrument Serif'").catch(function () {})] : []).concat([SND.load(["reveal", "bed", "flip"])]));

  // test hooks for screenshots: jump to a time in ms, read the clock
  window.__seek = function (ms) { playing = false; cancelAnimationFrame(raf); t = ms; render(); };
  window.__time = function () { return t; };
  window.__v2 = function () { return { phase: phase, tc: tc, ready: readyOn }; };

  resetState();
  addEventListener("load", function () {
    loaded.then(function () { send({ otc: "ready" }); });
    if (!inDeck && !window.OTC_HOLD) enter();
  });
})();
