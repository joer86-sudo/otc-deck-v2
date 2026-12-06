(function () {
  /* Deck contract (OTC_SLIDE_KIT.md). Inside the deck this slide sends ready / done / next / prev and
     obeys enter, leave, pause, resume, sound. Opened on its own, nothing here does anything. */
  var inDeck = window.parent !== window && !window.OTC_STANDALONE;
  var stage = document.getElementById("stage");
  function send(m) { if (inDeck) window.parent.postMessage(Object.assign({ otc: "" }, m), "*"); }

  window.OTC = window.OTC || {};
  window.OTC.deck = { inDeck: inDeck, send: send };
  if (!inDeck) return;

  stage.addEventListener("otc:done", function () { send({ otc: "done" }); });
  stage.addEventListener("otc:warm", function () { send({ otc: "warm" }); });   /* the deck may now load the next slide */
  /* The deck's first "enter" waits for this page to say "ready". On a slow connection the viewer may already
     have pressed Enter by then: that first "enter" must not send them back to the title card. */
  var left = false;
  window.addEventListener("message", function (e) {
    var m = e.data && e.data.otc, O = window.OTC;
    if (m === "enter" && !left && (stage.classList.contains("playing") || document.getElementById("enter").classList.contains("loading"))) return;
    if (m === "leave") left = true;
    if (m === "enter" || m === "leave") { O.show.stop(); O.opening.toTitle(); }
    else if (m === "end") { O.show.stop(); O.opening.toTitle(); O.opening.toLetter(); O.show.toEnd(); }
    else if (m === "pause") O.show.setPaused(true);
    else if (m === "resume") O.show.setPaused(false);
    else if (m === "sound") document.getElementById("voice").muted = !e.data.on;
    else if (m === "key") O.nav.key(e.data.key);
  });
  /* ready as soon as the page and its scripts are in (not after every picture and the film have loaded) */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { send({ otc: "ready" }); });
  else send({ otc: "ready" });
})();
