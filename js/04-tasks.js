"use strict";
/* 04 Görevler: sayılar oyun başında tohumdan bir kez üretilir, oyun boyunca sabit kalır.
   Her görev için kolay (0), orta (1), zor (2) kademe önceden üretilir; hangisinin gösterileceği
   oyuncunun performansına göre seçilir. Bölme sonuçları her zaman tam sayıdır. */
var RR = [[2, 4], [4, 7], [6, 10]];          /* yarıçap = 5 × aralık: 10-20, 20-35, 30-50 */
var NR = [[4, 8], [8, 16], [12, 30]];        /* bir payı bölme: kişi sayısı */
var NA = [[4, 6], [6, 8], [8, 10]];          /* Ayşe Teyze: tabak sayısı */
var NY = [[8, 12], [12, 20], [20, 40]];      /* meydan yufkası: kişi sayısı */
var NP = [[4, 5], [5, 6, 8], [8, 10, 12]];   /* oran görevi: ev yufkasının kişi sayısı */
function START(i) { return i < 2 ? 0 : 1; }  /* masanın ilk görevi kolay ya da orta başlar */
function pr(t) { return 5 * rnd(RR[t][0], RR[t][1]); }
function pick(a) { return a[rnd(0, a.length - 1)]; }
function pickN(a, lo, hi, cap) {
  var c = [], n, m;
  for (n = lo; n <= hi; n++) if (a % n === 0) c.push(n);
  if (!c.length) for (m = 2; m <= (cap || hi * 2); m++) if (a % m === 0) c.push(m);
  return c[rnd(0, c.length - 1)];
}

function payHm(r, n, D) {
  return function (v) {
    var a = 3 * r * r;
    if (v === 3 * D * D / n) {
      return tx("Çapı yarıçap sanmışsın. Yarıçap, çapın yarısıdır.",
        "You took the diameter as the radius. The radius is half of the diameter.");
    }
    if (v === a) {
      return tx("Bu tüm yufkanın alanı. Kişi sayısına bölmelisin.",
        "This is the area of the whole yufka. You need to divide by the number of people.");
    }
    if (v === a * n) {
      return tx("Bölmek yerine çarpmışsın. Bir payın alanı, alanın kişi sayısına bölünmesidir.",
        "You multiplied instead of dividing. The area of one share is the area divided by the number of people.");
    }
    if (v === 6 * r || v === 6 * r / n) {
      return tx("Bu çevre işlemi. Alan için yarıçap iki kez çarpılır.",
        "This is a circumference calculation. For area, the radius is multiplied twice.");
    }
    if (v === r * r / n) return tx("π = 3 değerini katmayı unutmuşsun.", "You forgot to include π = 3.");
    if (v === 3 * r || v === 3 * r / n) {
      return tx("Yarıçapı yalnızca bir kez kullanmışsın, kendisiyle çarpmalısın.",
        "You used the radius only once, you need to multiply it by itself.");
    }
    if (v === 3 * r * 2 || v === 3 * r * 2 / n) {
      return tx("Yarıçapı 2 ile çarpmışsın. Alan için yarıçap kendisiyle çarpılır.",
        "You multiplied the radius by 2. For area, the radius is multiplied by itself.");
    }
    return null;
  };
}

function ratHm(N, k) {
  return function (v) {
    if (v === N * k) {
      return tx("Yarıçap " + k + " katı olunca alan " + k + " × " + k + " = " + k * k + " katı olur.",
        "When the radius becomes " + k + " times bigger, the area becomes " + k + " × " + k + " = " + k * k +
        " times bigger.");
    }
    if (v === N) return tx("Yeni yufka daha büyük, daha çok kişiye yeter.",
        "The new yufka is bigger, so it feeds more people.");
    if (v === N + k) {
      return tx("Toplama değil, alanın kaç katına çıktığına bakmalısın.",
        "It is not addition, look at how many times bigger the area becomes.");
    }
    return null;
  };
}

/* Oran görevi: yarıçap k katına çıkınca kaç kişiye yeter. a = eski yufka, b = yeni yufka adı. */
var ENM = { ev: "home", köy: "village", yeni: "new", meydan: "festival" };
function ratTask(N, k, say, a, b) {
  var w = k === 2 ? "iki" : "üç", we = k === 2 ? "doubled" : "tripled";
  var ex = k === 2 ? "3 × 1 × 1 ve 3 × 2 × 2" : "3 × 1 × 1 ve 3 × 3 × 3";
  var exe = ex.replace(" ve ", " and ");
  var an = a.charAt(0).toUpperCase() + a.slice(1), bn = b.charAt(0).toUpperCase() + b.slice(1);
  var pos = b === "yeni" ? bn + " yufkanın" : bn + " yufkasının";
  var ae = ENM[a], be = ENM[b], aeC = ae.charAt(0).toUpperCase() + ae.slice(1);
  return {
    k: "num", N: N, kk: k,
    data: [tx(an + " yufkası " + N + " kişiye yetiyor.", "The " + ae + " yufka is enough for " + N + " people."),
      tx(pos + " yarıçapı, " + a + " yufkasının yarıçapının " + w + " katı.",
        "The " + be + " yufka’s radius is " + (k === 2 ? "double" : "triple") + " the " + ae + " yufka’s radius.")],
    ask: tx((b === "yeni" ? "Bu yeni yufka" : bn + " yufkası") + " kaç kişiye yeter?",
      b === "yeni" ? "How many people is this new yufka enough for?" :
        "How many people is the " + be + " yufka enough for?"),
    ans: N * k * k, hm: ratHm(N, k), say: say,
    hs: [tx("Yarıçap " + w + " katına çıkınca alan nasıl değişir? Yarıçap 1 ve " + k +
      " iken alanları karşılaştır: " + ex + ".",
      "What happens to the area when the radius is " + we + "? Compare the areas for radius 1 and " + k +
      ": " + exe + "."),
      tx("Yarıçap " + k + " katına çıkınca alan " + k + " × " + k + " = " + k * k + " katına çıkar.",
        "When the radius becomes " + k + " times bigger, the area becomes " + k + " × " + k + " = " + k * k +
        " times bigger."),
      tx("Alan " + k * k + " katı olduğuna göre kişi sayısı da " + k * k + " katı olur: " + N + " × " + k * k + " = ?",
        "Since the area is " + k * k + " times bigger, the number of people is " + k * k + " times bigger too: " +
        N + " × " + k * k + " = ?")]
  };
}

/* Masa 1: oklava ile yarıçap bul, sonra yufkayı tabaklara dağıt ve bir payın alanını yaz. */
function genAyse(j, t, pv) {
  var r, D, A, n;
  if (j === 0) {
    r = pr(t); D = 2 * r;
    return { k: "okl", tier: t, r: r, D: D, say: "", hs: [
      tx("Oklava yarıçapı gösterir, çapı değil.", "The rolling pin shows the radius, not the diameter."),
      tx("Yarıçap, çapın yarısıdır. Çapı ikiye bölmelisin.",
        "The radius is half of the diameter. You need to divide the diameter by 2."),
      tx("Çap " + D + " cm ise yarıçap " + D + " ÷ 2 = ? cm olur. Oklavayı oraya getir.",
        "If the diameter is " + D + " cm, the radius is " + D + " ÷ 2 = ? cm. Move the rolling pin there.")] };
  }
  r = pv.r; D = 2 * r; A = 3 * r * r; n = pickN(A, NA[t][0], NA[t][1], 16);
  return {
    k: "pay", tier: t, plates: true, lab: tx("çap = " + D + " cm", "diameter = " + D + " cm"), D: D, r: r, n: n,
    ask: tx("Bir payın alanı kaç cm²?", "What is the area of one share in cm²?"),
    data: [tx("Yufkanın çapı: " + D + " cm", "Diameter of the yufka: " + D + " cm"),
      tx("Yufka " + n + " kişiye bölünecek.", "The yufka will be divided among " + n + " people.")],
    ans: A / n,
    say: tx("Ayşe Teyze: “Yufka sacıma tam oturdu. Şimdi bu yufkanın bir yüzünü, alanları eşit " +
      "olacak şekilde " + n + " kişiye bölelim. Bir payın alanı kaç cm²? (π=3 olarak hesaplayalım.)”",
      "Aunt Ayşe: “The yufka fits my griddle perfectly. Now let’s divide one side of this yufka among " +
      n + " people so that the areas are equal. What is the area of one share in cm²? (Let’s use π = 3.)”"),
    hm: payHm(r, n, D),
    hs: [tx("Önce yufkanın tüm yüzünün alanını bulmalısın. Çap verilmiş, yarıçapı bulmak için " +
      "çapı ikiye böl.",
      "First find the area of the whole yufka. The diameter is given, so divide it by 2 to get the radius."),
      tx("Yarıçap " + r + " cm. Alan = 3 × yarıçap × yarıçap = 3 × " + r + " × " + r + ".",
        "The radius is " + r + " cm. Area = 3 × radius × radius = 3 × " + r + " × " + r + "."),
      tx("Yufkanın alanı " + A + " cm². Bunu " + n + " kişiye eşit böl: " + A + " ÷ " + n + " = ?",
        "The area of the yufka is " + A + " cm². Divide it equally among " + n + " people: " + A + " ÷ " + n +
        " = ?")]
  };
}

/* Masa 2: dört masayı payın alanına göre sırala. */
function genSort(j, t) {
  var cs = [], g = 0, used, r, A, ns, n, nn, p, cap, ps, ok, q;
  while (g++ < 600) {
    cs = []; used = {};
    while (cs.length < 4) {
      r = pr(t); A = 3 * r * r; ns = [];
      for (n = 4; n <= 12; n++) if (A % n === 0) ns.push(n);
      if (!ns.length) continue;
      nn = ns[rnd(0, ns.length - 1)]; p = A / nn;
      if (used[p]) continue;
      used[p] = 1; cap = rand() < .5;
      cs.push({ lab: tx("Yufkanın " + (cap ? "çapı " + 2 * r : "yarıçapı " + r) + " cm, " + nn + " kişi var.",
        "The yufka’s " + (cap ? "diameter is " + 2 * r : "radius is " + r) + " cm, there are " + nn + " people."),
        r: r, n: nn, val: cap ? 2 * r : r, cap: cap, pay: p, A: A });
    }
    ps = cs.map(function (c) { return c.pay; }).sort(function (a, b) { return a - b; });
    ok = true;
    for (q = 1; q < 4; q++) if (ps[q] / ps[q - 1] < 1.15) ok = false;
    if (ok) break;
  }
  var c0 = cs[0];
  return { k: "sort", tier: t, cards: cs, say: "", hs: [
    tx("Her masada önce yufkanın tüm alanını bul.", "At each table, first find the area of the whole yufka."),
    tx("Çapı verilen masada yarıçapı bulmak için çapı ikiye böl. Alan = 3 × yarıçap × yarıçap. " +
      "Sonra alanı kişi sayısına böl.",
      "Where the diameter is given, divide it by 2 to find the radius. Area = 3 × radius × radius. " +
      "Then divide the area by the number of people."),
    tx("Örnek (Masa A): yarıçap " + c0.r + " cm, alan 3 × " + c0.r + " × " + c0.r + " = " + c0.A +
      " cm², bir pay " + c0.A + " ÷ " + c0.n + " = " + c0.pay + " cm². Diğer üç masayı sen çöz.",
      "Example (Table A): radius " + c0.r + " cm, area 3 × " + c0.r + " × " + c0.r + " = " + c0.A +
      " cm², one share " + c0.A + " ÷ " + c0.n + " = " + c0.pay + " cm². You solve the other three tables.")] };
}

/* Masa 3: yarıçap katlanınca kaç kişiye yeter. */
function genMuhtar(j, t) {
  var N = pick(NP[t]), x;
  if (!j) x = ratTask(N, 2, "", "ev", "yeni");
  else {
    x = ratTask(N, 3, tx("Muhtar Amca: “Misafirler çoğaldı! Ev yufkası " + N + " kişiye yetiyor. " +
      "Bu sefer yarıçapı üç katına çıkararak yeni bir yufka açtık. Her kişiye ev yufkasındaki " +
      "kadar yufka düşecek. Bu yufka kaç kişiye yeter? (π=3 olarak hesaplayalım.)”",
      "Uncle Muhtar: “More guests have come! The home yufka is enough for " + N + " people. This time we " +
      "rolled out a new yufka with triple the radius. Each person will get as much yufka as from the home " +
      "yufka. How many people is this yufka enough for? (Let’s use π = 3.)”"), "ev", "yeni");
  }
  x.tier = t;
  return x;
}

/* Masa 4: Zeynep'in defterindeki hata (tek görev). */
function genZeynep(j, t) {
  var r = pr(t), D = 2 * r;
  return {
    k: "fix", tier: t, q: tx("Zeynep, çapı " + D + " cm olan yufkanın alanını aşağıdaki gibi " +
      "hesaplamış. Hatalı sayıyı bul ve doğrusunu yaz.",
      "Zeynep calculated the area of a yufka with a diameter of " + D + " cm like below. " +
      "Find the wrong number and write the correct one."),
    line: ["3", "×", "" + r, "×", "" + D, "=", 3 * r * D + " cm²"], bad: 4, ans: r, say: "",
    hm: function (v) {
      return v === D ? tx("Çapı olduğu gibi yazmışsın, yarıçap çapın yarısıdır.",
        "You wrote the diameter as it is, the radius is half of the diameter.") : null;
    },
    hs: [tx("Dairenin alanı hesaplanırken yarıçap kendisiyle çarpılır. " +
      "Çarpımdaki sayılardan hangisi yarıçap değil?",
      "When calculating the area of a circle, the radius is multiplied by itself. " +
      "Which of the numbers in the product is not the radius?"),
      tx("Yufkanın çapı " + D + " cm. Yarıçap, çapın yarısıdır: " + D + " ÷ 2 = ?",
        "The diameter of the yufka is " + D + " cm. The radius is half of the diameter: " + D + " ÷ 2 = ?"),
      tx("Doğru işlem: 3 × " + r + " × ? Sorulan yere yarıçapı yaz.",
        "The correct calculation: 3 × " + r + " × ? Write the radius in the blank.")]
  };
}

/* Masa 5: meydan yufkası. */
function genMeydan(j, t) {
  var r, D, A, n, P, N, x;
  if (j === 0) {
    r = pr(t); D = 2 * r; A = 3 * r * r; n = pickN(A, NY[t][0], NY[t][1]); P = A / n;
    return {
      k: "pay", tier: t, lab: tx("çap = " + D + " cm", "diameter = " + D + " cm"), D: D, r: r, P: P, n: n,
      ask: tx("Yufka kaç kişiye yeter?", "How many people is the yufka enough for?"),
      data: [tx("Meydan yufkasının çapı: " + D + " cm", "Diameter of the festival yufka: " + D + " cm"),
        tx("Bir payın alanı: " + P + " cm²", "Area of one share: " + P + " cm²")], ans: n, say: "",
      hm: function (v) {
        return v === 3 * D * D / P ? tx("Çapı yarıçap sanmışsın. Yarıçap, çapın yarısıdır.",
            "You took the diameter as the radius. The radius is half of the diameter.") :
          v === A ? tx("Bu yufkanın alanı. Kişi sayısı için alanı payın alanına bölmelisin.",
            "This is the area of the yufka. For the number of people, divide it by the area of one share.") :
          v === P ? tx("Bu bir payın alanı, kişi sayısını soruyoruz.",
            "This is the area of one share, we are asking for the number of people.") : null;
      },
      hs: [tx("Önce yufkanın tüm alanını bul. Çap verilmiş, yarıçapı bulmak için çapı ikiye böl.",
        "First find the area of the whole yufka. The diameter is given, so divide it by 2 to get the radius."),
        tx("Yarıçap " + r + " cm. Alan = 3 × " + r + " × " + r + ".",
          "The radius is " + r + " cm. Area = 3 × " + r + " × " + r + "."),
        tx("Alan " + A + " cm², bir pay " + P + " cm². Kişi sayısı: " + A + " ÷ " + P + " = ?",
          "The area is " + A + " cm², one share is " + P + " cm². Number of people: " + A + " ÷ " + P + " = ?")]
    };
  }
  N = pick(NP[t]);
  x = ratTask(N, 3, tx("Merve Usta: “Son soru! Meydanda şenlik var. Köy yufkası " + N +
    " kişiye yetiyor. Meydan yufkasının yarıçapı, köy yufkasının yarıçapının üç katı. Her kişiye " +
    "köy yufkasındaki kadar yufka düşerse meydan yufkası kaç kişiye yeter? (π=3 olarak hesaplayalım.)”",
    "Chef Merve: “Last question! There is a festival in the square. The village yufka is enough for " + N +
    " people. The festival yufka’s radius is triple the village yufka’s radius. If each person gets as much " +
    "yufka as from the village yufka, how many people is the festival yufka enough for? " +
    "(Let’s use π = 3.)”"), "köy", "meydan");
  x.tier = t;
  return x;
}

var G = [genAyse, genSort, genMuhtar, genZeynep, genMeydan];

/* st.all[masa][görev][kademe]: üç kademenin hepsi oyun başında üretilir. */
function ALL() {
  if (!st.all) {
    seedRng(st.seed);
    st.all = [];
    for (var i = 0; i < 5; i++) {
      var row = [], first = null;
      for (var j = 0; j < NT[i]; j++) {
        var v = [0, 1, 2].map(function (t) { return G[i](j, t, first); });
        if (j === 0) first = v[START(i)];
        row.push(v);
      }
      st.all.push(row);
    }
  }
  return st.all;
}
function tierOf(i, j, t) { return ALL()[i][j][Math.max(0, Math.min(2, t))]; }
