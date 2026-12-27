"use strict";
/* 09 Bitiş: toplam yıldız, rozetler, zorlanılan görevler (yalnızca cihazda), defter albümü, evde dene. */
function hardList() {
  var map = {}, out = [];
  st.hard.forEach(function (h) {
    var key = h.s + ":" + h.k;
    map[key] = map[key] || { s: h.s, k: h.k, p: 0 };
    map[key].p += h.w + h.h;
  });
  Object.keys(map).forEach(function (k) { out.push(map[k]); });
  out.sort(function (a, b) { return b.p - a.p; });
  return out.slice(0, 3);
}

V.end = function () {
  var total = 0, hl = hardList(), h;
  st.stars.forEach(function (x) { total += x || 0; });
  h = '<div class="talk"><img src="' + merveSrc("kutluyor") + '" alt="' + NM[4] + '" style="height:200px">' +
    '<div class="bub">' +
    tx("Harikasın çırağım! Bütün köy doydu, şenlik başladı. Artık sen de bir yufka ustası çırağısın! 🏅",
      "Wonderful, my apprentice! The whole village is full, and the festival has begun. " +
      "Now you are a yufka chef’s apprentice too! 🏅") +
    '</div></div><div class="pn"><div class="bigstars" aria-hidden="true">⭐ ⭐ ⭐</div>' +
    "<h3>" + tx("Toplam yıldız: ", "Total stars: ") + total + " / 15</h3><p>";
  for (var i = 0; i < 5; i++) h += '<span class="bd">' + badgeImg(i) + "</span>";
  h += '<span class="bd pop">' + badgeImg(5) + "</span></p>" +
    "<p><small>" + tx("5 masa rozeti ve final rozeti", "5 table badges and the final badge") + "</small></p></div>" +
    '<div class="pn"><h3>' + tx("En çok zorlandığın görevler", "The tasks you found hardest") + "</h3>";
  if (!hl.length) h += "<p>" + tx("Hepsini zorlanmadan çözdün!", "You solved them all without difficulty!") + "</p>";
  else {
    h += '<ol class="lst">' + hl.map(function (x) {
      return "<li>" + M[x.s].n + ": " + KL[x.k] + "</li>";
    }).join("") + "</ol>";
  }
  h += "<small>" + tx("Bu liste yalnızca bu cihazda tutulur, hiçbir yere gönderilmez.",
      "This list is kept only on this device and is not sent anywhere.") + "</small></div>" +
    '<div class="pn"><h3>📒 ' + tx("Defter kartları", "Notebook cards") + ' <span class="tag">' +
    tx("Kaynak", "Source") + '</span></h3>' +
    st.deft.map(function (i) { return "<p><b>" + M[i].c[0] + ":</b> " + M[i].c[1] + "</p>"; }).join("") +
    "<small>" + tx("Kaynak: ", "Source: ") + SRC + "</small><br><small>" +
    tx("Masalar, karakterler ve diyaloglar oyun kurgusudur.",
      "The tables, characters and dialogues are part of the game story.") + "</small></div>" +
    '<div class="pn"><h3>🏠 ' + tx("Evde dene", "Try at home") + "</h3><p>" +
    tx("Bir tabağın ya da yufkanın çapını ölç, alanını hesapla.",
      "Measure the diameter of a plate or a yufka and calculate its area.") + "</p></div>" +
    '<p><button class="btn" id="rp">' + tx("Yeniden oyna", "Play again") + "</button></p>";
  return h;
};
A.end = function () {
  S.win();
  /* Yıldızlar ekran açılır açılmaz dökülür (hareketi azalt açıkken yalnızca üstteki yıldız şeridi görünür). */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (var i = 0; i < 44; i++) {
      var e = document.createElement("span");
      e.className = "cf"; e.textContent = i % 5 === 4 ? "🫓" : "⭐";
      e.style.left = Math.random() * 94 + "%"; e.style.animationDelay = (Math.random() * 0.5) + "s";
      e.style.animationDuration = (2.2 + Math.random() * 1.6) + "s";
      document.body.appendChild(e);
      setTimeout(function (x) { x.remove(); }, 5000, e);
    }
  }
  $("#rp").onclick = function () { newGame(true); st.s = "map"; render(); };
};
