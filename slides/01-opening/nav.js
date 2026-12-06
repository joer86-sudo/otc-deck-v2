(function () {
  /* Back / forward through slide 1, like a deck.
     Steps: title card -> curtain film -> red stage (Start) -> the letter, scene by scene.
     Hidden arrows on the left and right edges fade in on hover; keys: arrows and PageUp/PageDown (clickers). */
  var $ = function (id) { return document.getElementById(id); };
  var stage = $("stage"), prev = $("prev"), next = $("next");

  function step() {
    var c = stage.classList;
    if (c.contains("started")) return "letter";
    if (c.contains("on-stage")) return "red";
    if (c.contains("playing")) return "film";
    return "title";
  }

  var deck = window.OTC.deck || { inDeck: false, send: function () {} };

  function back() {
    var s = step(), op = window.OTC.opening, show = window.OTC.show;
    if (s === "title") { deck.send({ otc: "prev" }); return; } /* in the deck: previous slide */
    if (s === "letter") { if (!show.back()) { show.stop(); op.toRed(); } }
    else if (s === "red" || s === "film") { show.stop(); op.toTitle(); }
    refresh();
  }

  function forward() {
    var s = step(), op = window.OTC.opening;
    if (s === "title") op.enter();
    else if (s === "film") op.skip();
    else if (s === "red") op.start();
    else if (!window.OTC.show.next()) deck.send({ otc: "next" }); /* after the last scene: next slide */
    refresh();
  }

  /* Nothing before the title; nothing after the last scene. In the deck, the arrows carry on to the
     neighbouring slides instead. */
  function refresh() {
    var s = step();
    prev.hidden = s === "title" && !deck.inDeck;
    next.hidden = s === "letter" && window.OTC.show.atEnd() && stage.classList.contains("done") && !deck.inDeck;
  }
  window.OTC.nav = { key: function (k) { if (k === "prev") back(); else if (k === "next") forward(); } };

  prev.addEventListener("click", function (e) { e.stopPropagation(); back(); });
  next.addEventListener("click", function (e) { e.stopPropagation(); forward(); });
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); back(); }
    else if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); forward(); }
  });
  new MutationObserver(refresh).observe(stage, { attributes: true, attributeFilter: ["class"] });
  refresh();
})();
