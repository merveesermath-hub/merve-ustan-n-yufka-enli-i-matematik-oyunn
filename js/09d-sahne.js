"use strict";
/* 09d Masa sahnesi: assets/sahne_M.mp4 varsa o oynar, yoksa durağan görsel. Üstüne efekt eklenmez. */
(function () {
  var eskiV = V.task, eskiLogic = dlgLogic;
  /* Balon yeri (%): masa sahibinin x konumu ve baş üstü. Sıra: Ayşe, Hatice, Muhtar, Zeynep. */
  var K = [[75.8, 28], [78.3, 30], [74.3, 21], [72.1, 36]], M0 = [36.5, 10];
  function var_() { return st.stage === "dlg" && st.sel >= 0 && st.sel < 4; }
  V.task = function () {
    if (!var_()) return eskiV();
    var i = st.sel, k = dlgList(MM())[st.di][0], a = k === 4 ? M0 : K[i], foto = "assets/sahne_" + i + ".webp";
    return '<div class="cs"><div class="skutu"><img src="' + foto + '" alt="' + NM[i] + ", " + NM[4] + '">' +
      '<video src="assets/sahne_' + i + (k === 4 ? "_merve" : "") + '.mp4"' +
      ' autoplay muted playsinline preload="auto" poster="' + foto + '"></video>' +
      '<button class="soz' + (k === 4 ? " ust" : "") + '" style="left:' + a[0] + "%;" +
      (k === 4 ? "top:2%" : "bottom:" + (101 - a[1]) + "%") + '"></button></div><p class="dip">' +
      tx("Devam etmek için konuşmanın üstüne tıkla.", "Click the speech bubble to continue.") + '</p></div>';
  };
  dlgLogic = function (m) {
    if (!var_()) return eskiLogic(m);
    var d = dlgList(m)[st.di], el = $(".soz"), v = $(".cs video"), txt = fmt(d[1]), n = 0;
    var son = dlgList(m).length;
    function yaz() { el.textContent = NM[d[0]] + ": " + txt.slice(0, n); }
    var tm = setInterval(function () {
      n++; yaz();
      if (n >= txt.length || !el.isConnected) clearInterval(tm);
    }, 30);
    v.onerror = function () { v.remove(); };
    el.onclick = function () {
      clearInterval(tm);
      S.tik(); st.di++;
      if (st.di >= son) { st.stage = "task"; st.hl = 0; }
      render();
    };
    el.onkeydown = function (e) { if (e.key === "Escape") $("#hm").click(); };
    el.focus();
  };
})();
/* Sahneler beklemeden açılsın: görsel ve videolar oyun başında belleğe alınır. */
window.SAHNE_ON = typeof Image === "function" && [0, 1, 2, 3].map(function (i) {
  var g = new Image();
  g.src = "assets/sahne_" + i + ".webp";
  return [g].concat(["", "_merve"].map(function (ek) {
    var v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    v.src = "assets/sahne_" + i + ek + ".mp4";
    return v;
  }));
});
