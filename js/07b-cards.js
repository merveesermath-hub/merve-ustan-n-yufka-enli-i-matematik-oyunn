"use strict";
/* 07b Keşif: kartlarla alan formülü ve özet. */
/* Kartlar: A = ▢ × ▢ × ▢. KK: 0 = π, 1 = yarıçap, 2 = "2", 3 = çap (dilden bağımsız). */
var KK = [0, 1, 1, 2, 3];
function kcard() {
  return {
    head: tx("Alanı bulalım", "Let’s find the area"), pre: "A =",
    pool: ["π", tx("yarıçap", "radius"), tx("yarıçap", "radius"), "2", tx("çap", "diameter")],
    intro: tx("Dikdörtgenin alanı, taban × yükseklik. Taban çevrenin yarısı, yükseklik yarıçap. " +
      "Dairenin alanını yaz:",
      "The area of the rectangle is base × height. The base is half the circumference, the height is " +
      "the radius. Write the area of the circle:"),
    hm: function (k) {
      return k.indexOf(2) >= 0 ? tx("Tabanı çevrenin yarısı almıştık. Çevreyi hatırla, yarısını al.",
          "We took the base as half the circumference. Remember the circumference and take half of it.") :
        k.indexOf(3) >= 0 ? tx("Dilimin uzun kenarı yarıçap, çap değil.",
          "The long side of the slice is the radius, not the diameter.") :
        k.indexOf(0) < 0 ? tx("Çevrenin yarısında π de var.", "Half the circumference has π in it.") : null;
    }
  };
}
function kStage4() { st.slots = []; kCard(); }
function kCard() {
  var a = kcard(), c = $("#kc"), sl = "";
  $("#ov").innerHTML = rectOv("");
  for (var i = 0; i < 3; i++) {
    sl += (i ? " × " : "") + '<button class="tile s" data-k="' + i + '" aria-label="' + tx("Kutu ", "Box ") + (i +
        1) + '">' +
      (st.slots[i] !== undefined ? a.pool[st.slots[i]] : "") + "</button>";
  }
  c.innerHTML = "<h3>" + a.head + "</h3><p>" + a.intro + '</p><div style="font-size:1.4rem">' + a.pre + " " +
    sl + "</div><div>" + a.pool.map(function (p, i) {
      return '<button class="tile cd" data-i="' + i + '" ' + (st.slots.indexOf(i) > -1 ? "disabled" : "") +
        ">" + p + "</button>";
    }).join("") + '</div><div class="fb" id="fb" aria-live="polite"></div><div id="kn"></div>';
  $$(".cd").forEach(function (b) { b.onclick = function () { kPick(+b.dataset.i); }; });
  $$(".tile.s").forEach(function (b) {
    b.onclick = function () {
      var k = +b.dataset.k;
      if (k < st.slots.length && st.slots.length < 3) { st.slots.splice(k, 1); S.tik(); kCard(); }
    };
  });
}
function kPick(i) {
  if (st.slots.length >= 3) return;
  S.tik(); st.slots.push(i);
  if (st.slots.length < 3) { kCard(); return; }
  var kinds = st.slots.map(function (x) { return KK[x]; });
  var good = kinds.slice().sort().join(",") === "0,1,1";
  kCard();
  if (good) {
    S.win(); kFb(tx("Sırrı buldun!", "You found the secret!"), "ok");
    $$(".cd,.tile.s").forEach(function (b) { b.disabled = true; });
    kAuto(6, 1800);
  } else {
    S.no(); kFb(kcard().hm(kinds) || tx("Bu kartlarla olmadı, bir daha dene.", "That did not work, try again."), "no");
    setTimeout(function () { st.slots = []; if (st.kn === 5) { kCard(); } }, 1900);
  }
}
function kStage5(c) {
  $("#ov").innerHTML = "";
  var rad = tx("yarıçap", "radius");
  c.innerHTML = '<h3>' + tx("Sırrı buldun! 🎉", "You found the secret! 🎉") + '</h3><div class="strip" role="img" ' +
    'aria-label="' + tx("çevrenin yarısı çarpı yarıçap eşittir alan",
        "half the circumference times radius equals area") +
    '"><span class="blk r">' + tx("çevrenin yarısı", "half the circumference") + '</span>' +
    '<span class="op">×</span><span class="blk y">' + rad + '</span><span class="op">=</span>' +
    '<span class="blk o">' + tx("alan", "area") + '</span></div><div class="fm" style="font-size:1.5rem;' +
    'font-weight:800">A = π × ' + rad + ' × ' + rad + '</div><p>' +
    tx("Hesabı kolaylaştırmak için π yerine 3 alırız: A = 3 × yarıçap × yarıçap. Artık yufkanın alanını " +
      "biliyoruz. Şimdi masalara geçelim.",
      "To make the calculation easier, we use 3 instead of π: A = 3 × radius × radius. Now we know the " +
      "area of yufka. Let’s move on to the tables.") + '</p><button class="btn" id="kgo">' +
    tx("Masalara geç ▶", "Go to the tables ▶") + '</button>';
  $("#kgo").onclick = function () { S.ok(); st.kdone = true; saveGame(); go("map"); };
}
