"use strict";
/* 05b Başlık ve harita ekranları, Merve Usta’nın yürümesi. */
V.title = function () {
  var sv = !!st.saved;
  return coverImg() + '<div class="covp" style="margin:auto"><img src="' + merveSrc("mutlu") +
    '" alt="' + NM[4] + '" style="height:230px;filter:drop-shadow(0 4px 3px rgba(0,0,0,.4))">' +
    '<h1 class="ttl">' + tx("Merve Usta’nın<br>Yufka Şenliği", "Chef Merve’s<br>Yufka Festival") +
    '</h1><div class="talk"><div class="bub">' +
    tx("Merhaba çırak! Köyde şenlik var, masalar yufka bekliyor. Gel, tezgâhıma geç!",
      "Hello, apprentice! There is a festival in the village, and the tables are waiting for yufka. " +
      "Come to my yufka stand!") + '</div></div>' +
    '<p><button class="btn" id="go">' + (sv ? tx("Devam et ▶", "Continue ▶") : tx("Başla ▶", "Start ▶")) +
    '</button></p>' +
    (sv ? '<p><button class="btn alt" id="rs">' + tx("Yeniden başla", "Start over") + '</button></p>' : "") +
    '<p><button class="btn alt" id="lg0" style="min-height:44px;padding:4px 14px">' +
    (LANG === "tr" ? "🌐 English" : "🌐 Türkçe") + '</button> ' +
    '<button class="btn alt" id="fs0" style="min-height:44px;padding:4px 14px">Aa ' + fsLabel() +
    '</button></p><small>' + tx("Tam ekranda açılır", "Opens in full screen") + '</small></div>';
};
A.title = function () {
  $("#go").onclick = function () {
    ctx();
    try {
      var e = document.documentElement, p = e.requestFullscreen && e.requestFullscreen();
      if (p && p.catch) p.catch(function () {});
    } catch (x) {}
    S.ok();
    if (st.saved) { var d = st.saved; st.saved = null; applyGame(d); go("map"); }
    else { newGame(false); startIntro(); }
  };
  $("#fs0").onclick = function () { cycleFs(); this.textContent = "Aa " + fsLabel(); S.tik(); };
  $("#lg0").onclick = function () { S.tik(); setLang(LANG === "tr" ? "en" : "tr"); };
  var rs = $("#rs");
  if (rs) rs.onclick = askRestart(rs, function () { clearGame(); st.saved = null; render(); });
};
/* Yanlışlıkla silinmesin: ilk dokunuş soru sorar, ikincisi onaylar. */
function askRestart(btn, fn) {
  var armed = false;
  return function () {
    if (!armed) { armed = true; btn.textContent = tx("Emin misin? Tekrar dokun", "Are you sure? Tap again"); S.no();
        return; }
    fn();
  };
}

/* Harita: son masada köylüler durur, Merve Usta en son oraya yürüyerek gelir. */
var KOY = [[59, 6.2], [64.2, 4.6], [69.6, 6.6], [75.4, 7.1]];
function koyluHTML(m) {
  return KOY.map(function (k, i) {
    return '<img class="chr" src="assets/koylu_' + (i + 1) + '.webp" alt="" style="left:' + k[0] + "%;top:" +
      m.cy + "%;width:" + k[1] + '%">';
  }).join("");
}
function wkX(i) { return i === 4 ? 85 : M[i].cx - 7; }

/* Harita */
V.map = function () {
  var kd = st.kdone;
  var h = '<div class="talk"><img src="' + merveSrc("mutlu") + '" alt="' + NM[4] + '"><div class="bub">' +
    (!kd ? tx("Önce sırrı öğrenelim! Merve Usta’nın tezgâhına gel.",
      "First let’s learn the secret! Come to Chef Merve’s yufka stand.") : st.cur === 0 ?
      tx("Şenlik başlıyor! Masaya dokun, ben de yanında olacağım. Herkes eşit pay alacak!",
        "The festival begins! Tap a table, I will be right beside you. Everyone will get an equal share!") :
      tx("Sıradaki masa seni bekliyor!", "The next table is waiting for you!")) +
    '</div></div><div class="mapw"><img class="map" src="' + IM.map + '" alt="' +
    tx("Şenlik krokisi", "Festival map") + '">';
  M.forEach(function (m, i) {
    var lk = !kd || i > st.cur, c = lk ? "lk" : i === st.cur ? "cur" : "dn";
    h += '<button class="hot ' + c + '" data-i="' + i + '" style="left:' + m.x + '%;top:' + m.y +
      '%" aria-label="' + m.n + (lk ? tx(" (kilitli)", " (locked)") : "") + '">' + (lk ? "🔒" : i < st.cur ? "⭐" : "") +
      '</button>' + (i === 4 && NEWIMG.koylu ? koyluHTML(m) : '<img class="chr" src="' + chSrc(m.ch) +
      '" alt="" style="left:' + m.cx + '%;top:' + m.cy + '%;width:6.5%">');
  });
  if (kd && st.cur < 5) {
    h += '<img class="walker" id="wk" src="' + merveSrc("mutlu") + '" alt="" style="left:' + wkX(st.cur) +
      '%;top:' + M[st.cur].cy + '%">';
  }
  h += '</div><div class="prog">';
  M.forEach(function (m, i) {
    h += '<img src="' + (i < st.cur ? IM.op[i] : IM.lk[i]) + '" alt="' + tx("Masa ", "Table ") + (i + 1) + '">';
  });
  return h + "</div>" + (kd ? "" : '<p><button class="btn" id="kb">' +
    tx("🪵 Tezgâha git", "🪵 Go to the yufka stand") + '</button></p>') +
    '<p><button class="btn alt" id="rs2">' +
    tx("↺ Yeniden başla", "↺ Start over") + '</button></p>';
};
A.map = function () {
  if (st.cur >= 5) { go("end"); return; }
  var kb = $("#kb");
  if (kb) kb.onclick = function () { S.tik(); startKesif(); };
  walk();
  $("#rs2").onclick = askRestart($("#rs2"), function () {
    clearGame(); st.saved = null; st = newState(st.snd); render();
  });
  $$(".hot").forEach(function (b) {
    b.onclick = function () {
      var i = +b.dataset.i;
      if (!st.kdone || i > st.cur) { S.no(); return; }
      S.tik(); startMasa(i);
    };
  });
};

/* Merve Usta önceki masadan yeni masaya tek kareli kayarak yürür (yalnızca transform). */
function walk() {
  var w = $("#wk"), f = st.from;
  st.from = -1;
  if (!w || f < 0 || f >= st.cur || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var mp = $(".mapw").getBoundingClientRect();
  w.style.setProperty("--dx", ((wkX(f) - wkX(st.cur)) * mp.width / 100) + "px");
  w.style.setProperty("--dy", ((M[f].cy - M[st.cur].cy) * mp.height / 100) + "px");
  w.style.transition = "none";
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      w.style.transition = "transform 1.1s ease-in-out";
      w.style.setProperty("--dx", "0px"); w.style.setProperty("--dy", "0px");
    });
  });
}

