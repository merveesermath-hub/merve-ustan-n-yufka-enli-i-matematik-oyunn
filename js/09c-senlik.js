"use strict";
/* 09c Son masa: mevcut resimlerle sofralı şenlik sahnesi. */
function sofra(i) {
  function kisi(src, x, h) {
    return '<img class="ks" src="' + src + '" alt="" style="left:' + x + '%;height:' + h + '%">';
  }
  var p = i < 3 ? kisi(chSrc(i), 50, 62) : i === 3 ? kisi(chSrc(3), 50, 60) : [20, 40, 60, 80].map(function (x, j) {
    return kisi("assets/koylu_" + (j + 1) + ".webp", x, 62);
  }).join("");
  return '<div class="sf sf' + i + '">' + p + '<img class="ort" src="assets/sofra_' + (i + 1) + '.webp" alt=""></div>';
}
function festSync() {
  var b = $("#fest");
  if (!b) return;
  if (st.s !== "task" || st.sel !== 4 || !/^(senlik|task)$/.test(st.stage)) b.remove();
  else b.className = st.stage === "task" ? "arka" : "";
}
/* Konuşma ve düğmeler 3 boyut açılmasa da çalışır. */
function festOpen() {
  if ($("#fest")) return;
  var box = document.createElement("div"), n = 0;
  var line = tx("Harika! Köy şenliğimizde çok güzel işler başardık. Şimdi son bir görevimiz kaldı. " +
    "Meydan yufkasını hazırlamak için yardımına ihtiyacımız var! Haydi, son sorularımızı birlikte çözelim!",
    "Wonderful! We’ve done great things at our village festival. Now we have one last task. " +
    "We need your help to make the giant festival yufka! Come on, let’s solve our last questions together!");
  box.id = "fest";
  box.innerHTML = '<img class="fon" src="assets/baslik_arkaplan.webp" alt=""><div class="krt"></div>' +
    '<div class="sfr">' + [0, 1, 2, 3, 4].map(sofra).join("") + "</div>" +
    '<div class="fui"><button class="ib" id="fh" aria-label="' + tx("Harita", "Map") + '">🏠</button>' +
    '<div class="alt2"><img class="usta" src="' + merveSrc("mutlu") + '" alt="' + NM[4] + '"><div>' +
    '<div class="bub" id="fsay" aria-live="polite"></div><button class="btn" id="sq" hidden>' +
    tx("Son Sorulara Geçelim ▶", "On to the last questions ▶") + "</button></div></div></div>";
  document.body.appendChild(box);
  function done() { n = line.length; $("#sq").hidden = false; }
  var timer = setInterval(function () {
    if (!box.isConnected) { clearInterval(timer); return; }
    n = Math.min(line.length, n + 1);
    $("#fsay").textContent = NM[4] + ": " + line.slice(0, n);
    if (n === line.length) { done(); clearInterval(timer); }
  }, 40);
  $("#fsay").onclick = function () { done(); $("#fsay").textContent = NM[4] + ": " + line; clearInterval(timer); };
  $("#fh").onclick = function () { box.remove(); go("map"); };
  $("#sq").onclick = function () { S.tik(); st.stage = "task"; render(); };
}
