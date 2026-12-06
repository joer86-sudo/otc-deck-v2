/* The slide's sound: a looping music bed and short effects, made in code (scripts/sound_tail.py).
   Web Audio, so pausing suspends everything at once (effects already scheduled wait too) and the bed
   loops without a gap. It listens to the deck itself: pause, resume, leave and {otc: "sound", on}.
     OTC_SOUND.load(["bed", "creak", ...])   files in media/sound/<name>.mp3 (bed.json: the loop length)
     OTC_SOUND.bed(on, seconds)              fade the music bed in or out
     OTC_SOUND.fx(name, delayMs, gain, pan)  play an effect (the delay counts only while playing)
     OTC_SOUND.cancel()                      drop effects that have not started yet (going back)
     OTC_SOUND.stop()                        fade everything out quickly (leaving the slide)
     OTC_SOUND.loadLayers()                  the score's layers (media/sound/layers.json, L_<name>.mp3): same length,
     OTC_SOUND.mix({drone: 1, pulse: .5}, s) played together in step; mix() fades each to its level (0 = silent)
   If the browser blocks sound, nothing breaks: the slide plays on silently. */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, out = null, bus = null, bedGain = null, bedSrc = null, buf = {}, pending = [], loading = null, paused = false, LOOP = null;
  var LAY = null, laySrc = {}, layGain = {}, layOn = false;
  var BED_LEVEL = .55;
  function newBus() {
    bus = ctx.createGain(); bus.connect(out);
    bedGain = ctx.createGain(); bedGain.gain.value = 0; bedGain.connect(bus);
  }
  function init() {
    if (ctx || !AC) return ctx;
    ctx = new AC(); out = ctx.createGain(); out.connect(ctx.destination); newBus();
    return ctx;
  }
  function load(names) {
    if (!init()) return Promise.resolve();
    var meta = names.indexOf("bed") < 0 ? Promise.resolve() : fetch("media/sound/bed.json").then(function (r) { return r.json(); }).then(function (j) { LOOP = j; }, function () {});
    loading = Promise.all([meta].concat(names.map(function (n) {
      return fetch("media/sound/" + n + ".mp3").then(function (r) { if (!r.ok) throw r; return r.arrayBuffer(); })
        .then(function (a) { return new Promise(function (res, rej) { ctx.decodeAudioData(a, res, rej); }); })
        .then(function (b) { buf[n] = b; }, function () {});
    })));
    return loading;
  }
  function loadLayers() {
    if (!init()) return Promise.resolve();
    return fetch("media/sound/layers.json").then(function (r) { return r.json(); }).then(function (j) {
      LAY = j;
      return Promise.all(j.layers.map(function (n) {
        return fetch("media/sound/L_" + n + ".mp3").then(function (r) { if (!r.ok) throw r; return r.arrayBuffer(); })
          .then(function (a) { return new Promise(function (res, rej) { ctx.decodeAudioData(a, res, rej); }); })
          .then(function (b) { buf["L_" + n] = b; }, function () {});
      }));
    }, function () {});
  }
  function startLayers() {
    if (layOn || !LAY) return;
    var now = ctx.currentTime + .05;
    LAY.layers.forEach(function (n) {
      var b = buf["L_" + n]; if (!b) return;
      var src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = b; src.loop = true; g.gain.value = 0;
      var off = 0;
      if (b.duration > LAY.loop) { off = Math.min(LAY.delay, b.duration - LAY.loop); src.loopStart = off; src.loopEnd = off + LAY.loop; }
      src.connect(g); g.connect(bus); src.start(now, off); laySrc[n] = src; layGain[n] = g;
    });
    layOn = true;
  }
  function mix(levels, seconds) {
    if (!ctx || !LAY) return;
    wake(); startLayers();
    var now = ctx.currentTime, s = Math.max(.05, seconds == null ? 2 : seconds), any = false;
    LAY.layers.forEach(function (n) {
      var g = layGain[n]; if (!g) return;
      var v = (levels && levels[n]) || 0; if (v > 0) any = true;
      g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(v, now + s);
    });
    if (!any) {                                           // all silent: let them go once faded
      var srcs = laySrc; laySrc = {}; layGain = {}; layOn = false;
      Object.keys(srcs).forEach(function (n) { try { srcs[n].stop(now + s + .1); } catch (e) {} });
    }
  }
  function wake() { if (ctx && ctx.state === "suspended" && !paused) ctx.resume().catch(function () {}); }
  function bed(on, seconds) {
    if (!ctx || !buf.bed) return;
    wake();
    var now = ctx.currentTime, s = Math.max(.02, seconds == null ? 1.5 : seconds);
    if (on && !bedSrc) {
      bedSrc = ctx.createBufferSource(); bedSrc.buffer = buf.bed; bedSrc.loop = true;
      var off = 0;
      if (LOOP && buf.bed.duration > LOOP.loop) {          // skip the MP3's encoder padding, so the loop has no gap
        off = Math.min(LOOP.delay, buf.bed.duration - LOOP.loop); bedSrc.loopStart = off; bedSrc.loopEnd = off + LOOP.loop;
      }
      bedSrc.connect(bedGain); bedSrc.start(now + .02, off);
    }
    bedGain.gain.cancelScheduledValues(now); bedGain.gain.setValueAtTime(bedGain.gain.value, now);
    bedGain.gain.linearRampToValueAtTime(on ? BED_LEVEL : 0, now + s);
    if (!on && bedSrc) { var b = bedSrc; bedSrc = null; try { b.stop(now + s + .05); } catch (e) {} }
  }
  function fx(name, delayMs, gain, pan, offset) {
    if (!ctx || !buf[name]) return;
    wake();
    var src = ctx.createBufferSource(), g = ctx.createGain(), node = g;
    src.buffer = buf[name]; g.gain.value = gain == null ? .8 : gain;
    src.connect(g);
    if (pan && ctx.createStereoPanner) { var p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    node.connect(bus);
    var at = ctx.currentTime + Math.max(0, (delayMs || 0) / 1000);
    src.start(at, Math.max(0, offset || 0));
    var item = { src: src, at: at };
    pending.push(item);
    src.onended = function () { var i = pending.indexOf(item); if (i >= 0) pending.splice(i, 1); };
  }
  function cancel() {
    if (!ctx) return;
    var now = ctx.currentTime;
    pending.slice().forEach(function (it) { if (it.at > now + .01) { try { it.src.stop(); } catch (e) {} } });
  }
  function stop() {                                       // a short fade, so nothing is cut off mid-note
    if (!ctx) return;
    var now = ctx.currentTime, old = bus;
    old.gain.cancelScheduledValues(now); old.gain.setValueAtTime(old.gain.value, now); old.gain.linearRampToValueAtTime(0, now + .6);
    pending.forEach(function (it) { try { it.src.stop(now + .7); } catch (e) {} });
    if (bedSrc) { try { bedSrc.stop(now + .7); } catch (e) {} }
    Object.keys(laySrc).forEach(function (n) { try { laySrc[n].stop(now + .7); } catch (e) {} });
    laySrc = {}; layGain = {}; layOn = false;
    pending = []; bedSrc = null;
    newBus();                                             // anything new starts on a fresh, full-level bus
  }
  function pause() { paused = true; if (ctx && ctx.state === "running") ctx.suspend().catch(function () {}); }
  function resume() { paused = false; if (ctx) ctx.resume().catch(function () {}); }
  function mute(on) { if (out) out.gain.value = on ? 0 : 1; }
  window.addEventListener("message", function (e) {
    var m = e.data && e.data.otc;
    if (m === "pause") pause();
    else if (m === "resume") resume();
    else if (m === "leave") { paused = false; stop(); wake(); }
    else if (m === "enter") { paused = false; wake(); }
    else if (m === "sound") mute(e.data.on === false);
  });
  // a click or key anywhere in the slide also unlocks sound
  ["pointerdown", "keydown"].forEach(function (ev) { addEventListener(ev, wake, true); });
  window.OTC_SOUND = { load: load, loadLayers: loadLayers, mix: mix, bed: bed, fx: fx, cancel: cancel, stop: stop, pause: pause, resume: resume, mute: mute,
    ready: function () { return loading || Promise.resolve(); }, state: function () { return ctx ? ctx.state : "none"; } };
})();
