"use strict";
/* 07 Keşif: dilimleri diz, dilim sayısını artır, daireyi dikdörtgene çevir, alanı bul.
   200 dilim bir kez oluşturulur; sürgüde yalnızca özellikler requestAnimationFrame ile güncellenir. */
var KSTEPS = [8, 16, 32, 64, 200], KMAX = 200;
var kx = null;

function kMsg() {
  return [tx("Dilimleri alttaki izlere diz. Kırmızı çizgili yaylı ▲ dilimler yukarı, mavi noktalı " +
    "yaylı ▼ dilimler aşağı bakar.",
    "Arrange the slices on the spots below. Slices with a red striped arc ▲ face up, and slices with a " +
    "blue dotted arc ▼ face down."),
    tx("Dairenin çevresi 2 × π × yarıçap. Kırmızı yaylar çevrenin yarısı, yani π × yarıçap.",
      "The circumference of the circle is 2 × π × radius. The red arcs are half of it, so π × radius."),
    tx("Dilim sayısını artır ve şekle iyice bak.", "Increase the number of slices and look closely at the shape."),
    tx("Şimdi daireyle dikdörtgen arasında gidip gel.", "Now go back and forth between the circle and the rectangle."),
    tx("Belirtilen kenarlara dokun.", "Tap the edges mentioned."),
    tx("Dikdörtgenin alanı taban çarpı yükseklik. Kartlarla dairenin alanını yaz.",
      "The area of the rectangle is base times height. Write the area of the circle with the cards."),
    tx("Sırrı buldun!", "You found the secret!")][st.kn];
}
function kHint() {
  return [tx("Kırmızı yaylı dilimler ▲ izlere, mavi yaylı dilimler ▼ izlere gider. " +
    "Dokunarak da yerleştirebilirsin.",
    "Slices with red arcs go to the ▲ spots, slices with blue arcs go to the ▼ spots. " +
    "You can also place them by tapping."),
    tx("Kırmızı yaylar dairenin üst yarısı, mavi yaylar alt yarısı. İkisi eşit.",
      "The red arcs are the upper half of the circle, the blue arcs are the lower half. They are equal."),
    tx("Sürgüyü sağa çek, dilimler incelir ve şekil değişir.",
      "Pull the slider to the right, the slices get thinner and the shape changes."),
    tx("Sürgüyü en sola çek, sonra en sağa. Hiçbir dilim eklenmiyor, atılmıyor.",
      "Pull the slider all the way left, then all the way right. No slice is added or removed."),
    tx("Dikdörtgenin üst, alt ve sol kenarına dokun.", "Tap the top, bottom and left edges of the rectangle."),
    tx("Tabanı çevrenin yarısı, yüksekliği yarıçap. Çevrenin yarısında π de var.",
      "The base is half the circumference, the height is the radius. Half the circumference has π in it."),
    tx("Masalara geçmeye hazırsın!", "You are ready for the tables!")][st.kn];
}
function kFb(txt, cls) {
  var f = $("#fb");
  if (f) { f.className = "fb " + (cls || ""); f.textContent = txt; }
}

function kBody() {
  return '<div class="two"><div class="pn"><svg id="ks" viewBox="0 0 360 275" role="img" ' +
    'aria-label="' + tx("Yufka dilimleri", "Yufka slices") +
        '"><rect x="0" y="0" width="360" height="275" rx="16" fill="#9a5f2e"/>' +
    '<g id="sl"></g><g id="wg"></g><g id="ov"></g></svg></div><div class="pn" id="kc"></div></div>';
}

function kWedge(i) {
  return '<g class="w" data-i="' + i + '"><path class="wp"/><path class="wa" fill="none" pathLength="1"/>' +
    (i < 16 ? '<text class="wt" text-anchor="middle">▲</text>' : "") +
    (i === 0 ? '<line class="wl" x1="0" y1="0" x2="0" y2="' + (-R0) + '" stroke="#fff" ' +
      'stroke-width="2" stroke-dasharray="3 3" pointer-events="none"/>' : "") + "</g>";
}
function kGhost(j) {
  var k = j % 2, c = ARC[k].c, dash = k ? "0.1 6" : "4 3";
  return '<g class="gs" data-j="' + j + '" transform="' + slotStr(slotT(j, 8)) + '" tabindex="-1" ' +
    'role="button" aria-label="' + (k ? tx("Aşağı bakan yuva ", "Spot for a slice facing down ") :
    tx("Yukarı bakan yuva ", "Spot for a slice facing up ")) + (j + 1) + '">' +
    '<path d="' + wedgeD(8) + '" fill="' + FILL[k] + '" fill-opacity=".3" stroke="' + c +
    '" stroke-width="2.5" stroke-dasharray="' + dash + '" stroke-linecap="round"/>' +
    '<text y="' + (-R0 * .55) + '" text-anchor="middle" class="wt" opacity=".6">▲</text></g>';
}

/* n dilimin şekil, renk ve desenini ayarlar (yalnızca dilim sayısı değişince çağrılır). */
function kStyle(n) {
  var d = wedgeD(n), a = arcD(n), sw = n <= 8 ? 5 : n <= 16 ? 4 : n <= 32 ? 3 : n <= 64 ? 2.2 : 1.6, i, g, k, p, q, tx;
  for (i = 0; i < kx.els.length; i++) {
    g = kx.els[i];
    if (i >= n) { g.style.display = "none"; continue; }
    g.style.display = ""; k = kindOf(i, n);
    p = g.querySelector(".wp"); q = g.querySelector(".wa");
    p.setAttribute("d", d); p.setAttribute("fill", FILL[k]);
    p.setAttribute("stroke", n > 100 ? "none" : "#5a2e12");
    p.setAttribute("stroke-width", n > 32 ? .6 : 1.2);
    q.setAttribute("d", a); q.setAttribute("stroke", ARC[k].c); q.setAttribute("stroke-width", sw);
    q.setAttribute("stroke-dasharray", ARC[k].dash); q.setAttribute("stroke-linecap", ARC[k].cap);
    tx = g.querySelector(".wt");
    if (tx) {
      tx.style.display = n <= 16 ? "" : "none"; tx.setAttribute("y", -R0 * .55);
      tx.style.fontSize = (n <= 8 ? 18 : 11) + "px";
    }
  }
}
function kDraw() {
  kx.raf = 0;
  for (var i = 0; i < kx.n; i++) kx.els[i].setAttribute("transform", lerpT(i, kx.n, kx.l));
}
function kReq() { if (!kx.raf) kx.raf = requestAnimationFrame(kDraw); }
function kSetN(n, l) { kx.n = n; kx.l = l; kStyle(n); kReq(); }

function kInit() {
  var svg = $("#ks"), h = "", i;
  kx = { svg: svg, n: 8, l: 0, raf: 0, sel: -1, els: [], gh: [], tapped: {}, seen0: false, r200: false, ovOn: false };
  for (i = 0; i < 8; i++) h += kGhost(i);
  $("#sl").innerHTML = h;
  h = "";
  for (i = 0; i < KMAX; i++) h += kWedge(i);
  $("#wg").innerHTML = h;
  kx.els = $$("#wg .w"); kx.gh = $$("#sl .gs");
  kStyle(8);
  kx.els.slice(0, 8).forEach(function (g, i) {
    g.setAttribute("transform", ringT(i, 8));
    g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
    g.setAttribute("aria-label", (kindOf(i, 8) ? tx("Mavi noktalı ▼ dilim ", "Blue dotted ▼ slice ") :
      tx("Kırmızı çizgili ▲ dilim ", "Red striped ▲ slice ")) + (i + 1));
    kDrag(g, i);
    g.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault(); kSelect(i, true);
    });
  });
  kx.gh.forEach(function (s, j) {
    s.addEventListener("click", function () { kSlot(j); });
    s.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); kSlot(j); }
    });
  });
  kUI();
}

/* Sürükleme: dilim önce en üste alınır, işaretçi ondan SONRA yakalanır (drag içinde). */
function kDrag(g, i) {
  var kind = kindOf(i, 8), rot = kind ? 180 : 0, sx = 0, sy = 0;
  function put(p) { g.setAttribute("transform", "translate(" + p.x + " " + p.y + ") rotate(" + rot + ")"); }
  drag(g, kx.svg, function (p) {
    sx = p.x; sy = p.y; $("#wg").appendChild(g); put(p);
  }, put, function (p, cancel) {
    g.setAttribute("transform", ringT(i, 8));
    if (cancel) return;
    if (Math.hypot(p.x - sx, p.y - sy) < 6) { kSelect(i, false); return; }
    var bk = -1, bd = 50, any = -1, j, t, dd;
    for (j = 0; j < 8; j++) {
      if (st.occ[j]) continue;
      t = slotT(j, 8); dd = Math.hypot(p.x - t.x, p.y - t.y);
      if (dd < 50 && any < 0) any = j;
      if (j % 2 === kind && dd < bd) { bd = dd; bk = j; }
    }
    if (bk >= 0) kPlace(i, bk);
    else {
      S.no();
      kFb(any >= 0 ? tx("Bu iz " + KIND_TXT[1 - kind] + " yeri. ", "This spot is for the " + KIND_TXT[1 - kind] +
          ". ") +
        KIND_HINT : tx("Dilimi yay desenine uygun ize bırak.",
            "Drop the slice on the spot that matches its arc pattern."), "no");
    }
  });
}
function kDeselect() {
  if (kx.sel >= 0) kx.els[kx.sel].classList.remove("sel");
  kx.sel = -1;
  kx.gh.forEach(function (s) { s.setAttribute("tabindex", "-1"); s.classList.remove("tgt"); });
}
/* Dokunarak yerleştirme: önce dilim, sonra yer. */
function kSelect(i, focus) {
  if (kx.sel === i) { kDeselect(); kFb(""); return; }
  kDeselect(); kx.sel = i; kx.els[i].classList.add("sel"); S.tik();
  var k = kindOf(i, 8), first = null;
  kx.gh.forEach(function (s, j) {
    if (j % 2 !== k || st.occ[j]) return;
    s.setAttribute("tabindex", "0"); s.classList.add("tgt"); first = first || s;
  });
  kFb(tx("Şimdi " + KIND_TXT[k] + " yerine dokun.", "Now tap the spot for the " + KIND_TXT[k] + "."));
  if (focus && first) first.focus();
}
function kSlot(j) {
  if (st.occ[j]) return;
  if (kx.sel < 0) { S.no(); kFb(tx("Önce bir dilime dokun, sonra yerine dokun.",
      "First tap a slice, then tap its spot."), "no"); return; }
  if (kindOf(kx.sel, 8) !== j % 2) {
    S.no(); kFb(tx("Bu iz " + KIND_TXT[1 - kindOf(kx.sel, 8)] + " yeri. ",
      "This spot is for the " + KIND_TXT[1 - kindOf(kx.sel, 8)] + ". ") + KIND_HINT, "no"); return;
  }
  kPlace(kx.sel, j);
}
function kPlace(i, j) {
  var g = kx.els[i], gh = kx.gh[j];
  kDeselect();
  g.setAttribute("transform", slotStr(slotT(j, 8)));
  g.removeAttribute("tabindex"); g.removeAttribute("role"); g.classList.add("fl");
  g.style.pointerEvents = "none";
  gh.removeAttribute("tabindex"); gh.style.display = "none";
  st.occ[j] = 1; st.cnt++; S.ok();
  if (st.cnt === 8) { S.win(); st.kn = 1; kx.n = 8; kx.l = 1; }
  kUI();
}

/* Sağ panel: aşamaya göre */
function kUI() {
  var c = $("#kc"), k = st.kn, sy = $("#sy");
  if (sy) sy.textContent = NM[4] + ": “" + kMsg() + "”";
  if (k === 0) {
    c.innerHTML = "<h3>" + tx("Dilimleri diz", "Arrange the slices") + "</h3><p>" +
      tx("Her dilimi, yay desenine uygun ize sürükle. Ya da önce dilime, sonra yerine dokun.",
        "Drag each slice to the spot that matches its arc pattern. Or tap a slice first, then its spot.") +
      '</p><p><span class="lg r">' + tx("▲ Kırmızı çizgili yay: yukarı", "▲ Red striped arc: up") + '</span> ' +
      '<span class="lg b">' + tx("▼ Mavi noktalı yay: aşağı", "▼ Blue dotted arc: down") + '</span></p><p><b>' +
          st.cnt +
      ' / 8</b></p><div class="fb" id="fb" aria-live="polite"></div>';
    return;
  }
  if (k === 1) return kStageC(c);
  if (k === 2) return kStage1(c);
  if (k === 3) return kStage2(c);
  if (k === 4) return kStage3(c);
  if (k === 5) return kStage4(c);
  kStage5(c);
}
/* Devam düğmesi gösterir; basılmazsa kısa süre sonra kendiliğinden ilerler. */
function kAuto(to, ms) {
  var from = st.kn;
  kNext(tx("Devam ▶", "Continue ▶"), to);
  setTimeout(function () {
    if (st.kn === from && st.s === "task" && st.stage === "kesif") { st.kn = to; kUI(); }
  }, ms);
}
/* Çevre geçişi: önce daire, sonra çevrenin yarısı = π × yarıçap. */
function kStageC(c) {
  kSetN(8, 0); $("#ov").innerHTML = "";
  c.innerHTML = '<h3>' + tx("Çevre", "Circumference") + '</h3><div class="strip" role="img" aria-label="' +
    tx("Çevre iki yarıdan oluşur", "The circumference is made of two halves") + '">' +
    '<span class="blk r">' + tx("kırmızı yaylar", "red arcs") + '</span><span class="op">+</span>' +
    '<span class="blk b">' + tx("mavi yaylar", "blue arcs") + '</span><span class="op">=</span>' +
    '<span class="blk y">' + tx("çevre", "circumference") + '</span></div><p>' +
    tx("Çevre = 2 × π × yarıçap", "Circumference = 2 × π × radius") + '</p><p>' +
    tx("Her yarısı: ", "Each half: ") + '<b>' + tx("π × yarıçap", "π × radius") + '</b></p><div id="kn"></div>';
  kNext(tx("Devam ▶", "Continue ▶"), 2);
}
function kNext(label, to) {
  var b = $("#kn");
  b.innerHTML = '<button class="btn" id="kgo2">' + label + "</button>";
  $("#kgo2").onclick = function () { S.ok(); st.kn = to; kUI(); };
}
function kStage1(c) {
  kSetN(8, 1);
  c.innerHTML = '<h3>' + tx("Daha çok dilim!", "More slices!") + '</h3><p>' +
    tx("Sürgüyü çek, dilim sayısını artır ve şekle bak.",
      "Pull the slider, increase the number of slices and look at the shape.") + '</p>' +
    '<b id="dn">' + tx("8 dilim", "8 slices") + '</b><input type="range" id="rg" min="0" max="4" step="1" ' +
    'value="0" aria-label="' + tx("Dilim sayısı", "Number of slices") + '"><div class="fb" id="fb" ' +
    'aria-live="polite"></div><div id="kn"></div>';
  $("#rg").oninput = function () {
    var n = KSTEPS[+this.value];
    S.tik(); kSetN(n, 1); $("#dn").textContent = n + tx(" dilim", " slices");
    if (n === KMAX && !kx.r200) {
      kx.r200 = true; kFb(tx("Dilimler o kadar incelmiş ki kenarlar neredeyse düzleşti!",
        "The slices got so thin that the edges are almost flat!"), "ok");
      kNext(tx("Devam ▶", "Continue ▶"), 3);
    }
  };
}
function kStage2(c) {
  if (kx.n !== KMAX) kSetN(KMAX, 1);
  kx.seen0 = false; kx.ovOn = true;
  $("#ov").innerHTML = rectOv("");
  c.innerHTML = '<h3>' + tx("Daire ⇄ dikdörtgen", "Circle ⇄ rectangle") + '</h3><p>' +
    tx("Sürgüyü en sola çek, dilimler daire olsun. Sonra tekrar en sağa çek.",
      "Pull the slider all the way left so the slices form a circle. Then pull it all the way right again.") +
    '</p><input type="range" id="lr" min="0" max="100" value="100" aria-label="' +
    tx("Daire dikdörtgen sürgüsü", "Circle and rectangle slider") +
        '"><div class="fb" id="fb" aria-live="polite"></div><div id="kn"></div>';
  $("#lr").oninput = function () {
    var l = this.value / 100, on = l >= .98;
    kx.l = l; kReq();
    if (on !== kx.ovOn) { kx.ovOn = on; $("#ov").innerHTML = on ? rectOv("") : ""; }
    if (l <= .02) kx.seen0 = true;
    if (kx.seen0 && on) {
      kx.seen0 = false; S.win();
      kFb(tx("Dilimleri sadece yer değiştirdik, hiçbir şey eklemedik ya da atmadık. " +
        "Dairenin alanı ile dikdörtgenin alanı aynı!",
        "We only moved the slices, we did not add or remove anything. " +
        "The area of the circle and the area of the rectangle are the same!"), "ok");
      kAuto(4, 5000);
    }
  };
}
function kEdge(key, x, y, w, h, name) {
  return '<g class="ez" data-k="' + key + '" tabindex="0" role="button" aria-label="' + name + '">' +
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff" fill-opacity=".03"/></g>';
}
function kEdgeTxt(x, y, t, rot) {
  return '<text transform="translate(' + x + " " + y + ")" + (rot ? " rotate(-90)" : "") + '" text-anchor="middle" ' +
    'fill="#fff" stroke="#3a1a08" stroke-width="3" paint-order="stroke" pointer-events="none" ' +
    'style="font-size:10px">' + t + "</text>";
}
function kStage3(c) {
  var b = rectBox(), x1 = b.x + b.w, yb = b.y + b.h;
  kx.tapped = {}; kSetN(KMAX, 1);
  $("#ov").innerHTML = rectOv(kEdge("t", b.x, b.y - 18, b.w, 26, tx("Üst kenar", "Top edge")) +
    kEdge("b", b.x, yb - 10, b.w, 26, tx("Alt kenar", "Bottom edge")) +
    kEdge("l", b.x - 28, b.y, 32, b.h, tx("Sol kenar", "Left edge")));
  c.innerHTML = '<h3>' + tx("Kenarlara dokun", "Tap the edges") + '</h3><p>' +
    tx("Dikdörtgenin üst, alt ve sol kenarına dokun.", "Tap the top, bottom and left edges of the rectangle.") +
        '</p>' +
    '<div class="fb" id="fb" aria-live="polite"></div><div id="kn"></div>';
  var info = {
    l: ['<line x1="' + b.x + '" y1="' + b.y + '" x2="' + b.x + '" y2="' + yb + '" stroke="#fff" stroke-width="5"/>' +
      kEdgeTxt(b.x - 12, b.y + b.h / 2, tx("yükseklik = yarıçap", "height = radius"), true),
      tx("Sol kenar: yükseklik = yarıçap.", "Left edge: height = radius.")],
    t: ['<line x1="' + b.x + '" y1="' + b.y + '" x2="' + x1 + '" y2="' + b.y + '" stroke="#d62828" ' +
      'stroke-width="5" stroke-dasharray="10 6"/>' +
      kEdgeTxt(CX, b.y - 8, tx("kırmızı yaylar = çevrenin yarısı = π × yarıçap",
        "red arcs = half the circumference = π × radius")),
      tx("Üst kenar: kırmızı yaylar çevrenin yarısı, π × yarıçap. Uzun kenar bu.",
        "Top edge: the red arcs are half the circumference, π × radius. This is the long side.")],
    b: ['<line x1="' + b.x + '" y1="' + yb + '" x2="' + x1 + '" y2="' + yb + '" stroke="#1d4ed8" ' +
      'stroke-width="5" stroke-dasharray="0.1 9" stroke-linecap="round"/>' +
      kEdgeTxt(CX, yb + 20, tx("mavi yaylar = çevrenin yarısı = π × yarıçap",
        "blue arcs = half the circumference = π × radius")),
      tx("Alt kenar: mavi yaylar da çevrenin yarısı, π × yarıçap.",
        "Bottom edge: the blue arcs are also half the circumference, π × radius.")]
  };
  $$(".ez").forEach(function (z) {
    function tap() {
      var key = z.dataset.k;
      if (kx.tapped[key]) return;
      S.ok(); kx.tapped[key] = 1;
      $("#ov").insertAdjacentHTML("beforeend", '<g pointer-events="none">' + info[key][0] + "</g>");
      kFb(info[key][1], "ok");
      if (kx.tapped.l && kx.tapped.t && kx.tapped.b) {
        kFb(tx("Taban π × yarıçap, yükseklik yarıçap. Kırmızı ile mavi yaylar eşit: her biri çevrenin yarısı.",
          "The base is π × radius, the height is the radius. The red and blue arcs are equal: " +
          "each is half the circumference."), "ok");
        kAuto(5, 5000);
      }
    }
    z.addEventListener("click", tap);
    z.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(); }
    });
  });
}
