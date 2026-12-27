"use strict";
/* 09e Sade geçişler: haritada masaya yaklaşma, ekranlar arasında yumuşak hafif kararıp açılma. */
(function () {
  var eskiRender = render, eskiMasa = startMasa, son = "", mesgul = false, perde = null;
  function hareketli() {
    return !!document.body.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function perdeAl() {
    if (!perde) {
      perde = document.createElement("div");
      perde.style.cssText = "position:fixed;inset:0;z-index:100;background:#2b1608;opacity:0;pointer-events:none";
      document.body.appendChild(perde);
    }
    return perde;
  }
  render = function () {
    eskiRender();
    var simdi = st.s + "|" + (st.s === "task" ? st.stage + "|" + st.sel : "");
    if (simdi === son || !hareketli()) { son = simdi; return; }
    son = simdi;
    perdeAl().animate([{ opacity: .35 }, { opacity: 0 }], { duration: 550, easing: "ease-out" });
  };
  startMasa = function (i) {
    var h = hareketli() && $(".mapw");
    if (!h) return eskiMasa(i);
    if (mesgul) return;
    mesgul = true;
    h.style.transformOrigin = M[i].cx + "% " + M[i].cy + "%";
    var ayar = { duration: 600, easing: "ease-in", fill: "forwards" };
    var z = h.animate([{ transform: "scale(1)" }, { transform: "scale(1.5)" }], ayar);
    var p = perdeAl().animate([{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: .35 }], ayar);
    setTimeout(function () {
      mesgul = false;
      z.cancel();
      p.cancel();
      if (st.s === "map") eskiMasa(i);
    }, 600);
  };
})();
