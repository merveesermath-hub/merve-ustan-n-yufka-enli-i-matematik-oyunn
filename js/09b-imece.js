"use strict";
/* 09b Geri (önceki ekranlara bakış), açılış ekranının hareketleri. */
var past = [];
function keepScreen() {
  festSync();
  if (st.s === "title") { past = []; return; }
  var m = app.querySelector && app.querySelector("main");
  if (!m) return;
  $$("#app input").forEach(function (i) { i.setAttribute("value", i.value); });
  if (past[past.length - 1] !== m.innerHTML) past.push(m.innerHTML);
  if (past.length > 40) past.shift();
}
/* Yalnızca bakılır: alttaki ekran, cevaplar ve yıldızlar değişmez. */
function openBack() {
  if (!past.length || $("#past")) return;
  var i = past.length - 1, o = document.createElement("div");
  o.id = "past";
  o.style.cssText = "position:fixed;inset:0;overflow:auto;z-index:50;padding:8px";
  o.style.background = getComputedStyle(document.body).background;
  document.body.appendChild(o);
  function show() {
    o.innerHTML = '<div style="max-width:' + app.offsetWidth + 'px;margin:auto">' +
      '<div style="display:flex;gap:8px;justify-content:space-between">' +
      '<button class="btn alt" id="pb"' + (i ? "" : " disabled") + '>◀ ' + tx("Önceki", "Previous") + '</button>' +
      '<button class="btn" id="pc">' + tx("Oyuna dön ▶", "Back to the game ▶") + '</button></div>' +
      '<main style="pointer-events:none">' + past[i] + "</main></div>";
    $("#pb").onclick = function () { i--; show(); };
    $("#pc").onclick = function () { o.remove(); };
  }
  show();
}
function villagers() {
  return '<div style="display:flex;justify-content:center;gap:10px">' + [1, 2, 3, 4].map(function (i) {
    return '<img src="assets/koylu_' + i + '.webp" alt="" style="height:120px">';
  }).join("") + "</div>";
}
/* Açılış resminin üstünde duman, kuşlar ve ışıklar. */
function ambient() {
  var h = "", i;
  for (i = 0; i < 6; i++) h += '<i class="dmn" style="left:' + (i < 3 ? 14 : 82) + '%;' +
      'animation-delay:-' + i * 1.3 + 's"></i>';
  for (i = 0; i < 3; i++) h += '<i class="kus" style="top:' + (7 + i * 5) + '%;animation-delay:-' + i * 4 + 's">〰</i>';
  for (i = 0; i < 12; i++) {
    h += '<i class="isk" style="left:' + (i * 37 % 97) + '%;top:' +
      (30 + i * 23 % 50) + '%;animation-delay:-' + i * .4 + 's"></i>';
  }
  return '<div class="amb" aria-hidden="true">' + h + "</div>";
}
