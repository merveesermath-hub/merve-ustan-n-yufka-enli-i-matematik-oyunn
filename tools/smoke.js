"use strict";
/* Duman testi: sahte DOM ile tüm ekranları ve görev türlerini çalıştırır, "undefined" ve NaN arar.
   Çalıştırma: node tools/smoke.js */
var fs = require("fs"), vm = require("vm"), path = require("path");
var root = path.join(__dirname, "..");
var fails = [];
function fail(m) { fails.push(m); }

function stub() {
  var store = {};
  var f = function () { return stub(); };
  return new Proxy(f, {
    get: function (t, k) {
      if (k in store) return store[k];
      if (k === Symbol.toPrimitive) return function () { return ""; };
      if (k === "length") return 0;
      if (k === "value") return "";
      if (k === "dataset") { store[k] = {}; return store[k]; }
      if (k === "classList") return { add: f, remove: f, toggle: f, contains: function () { return false; } };
      return stub();
    },
    set: function (t, k, v) { store[k] = v; return true; }
  });
}
var mem = {};
var ctx = vm.createContext({
  console: console, setTimeout: function () { return 0; }, setInterval: function () { return 0; },
  clearInterval: function () {}, requestAnimationFrame: function () { return 0; },
  localStorage: { getItem: function (k) { return mem[k] || null; }, setItem: function (k, v) { mem[k] = v; },
    removeItem: function (k) { delete mem[k]; } },
  document: { querySelector: function () { return stub(); }, querySelectorAll: function () { return []; },
    createElement: function () { return stub(); }, body: stub(), documentElement: stub() }
});
ctx.window = ctx;
ctx.matchMedia = function () { return { matches: false }; };
function run(code) { return vm.runInContext(code, ctx); }

var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var files = [];
html.replace(/src="(js\/[^"]+)"/g, function (m, f) { files.push(f); });
files.forEach(function (f) {
  try { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }); }
  catch (e) { fail("Yükleme hatası " + f + ": " + e.message); }
});

var curLang = "tr";
var LEAK = /yarıçap|kişi|çevre|dokun|tabak|dilim|hesapla|masa|doğru|ipucu|yanlış|yufkan|alan[ıi]n|bölme|çarp/i;
function bad(tag, s) {
  if (typeof s !== "string") { fail(tag + ": metin değil"); return; }
  if (/undefined|NaN|\[object/.test(s)) fail(tag + ": undefined/NaN bulundu: " + s.slice(0, 80));
  if (curLang === "en") {
    var allowed = /pişirgeç|Ayşe|İmece|Küçükkömürler|Muhtar|yuwka|Yuwka|Türkçe|English/g;
    var plain = s.replace(/<[^>]*>/g, " ").replace(allowed, " ");
    if (LEAK.test(plain) || /[çğıöşüÇĞİÖŞÜ]/.test(plain)) {
      fail(tag + ": İngilizce metinde Türkçe kaldı: " + plain.slice(0, 90));
    }
  }
}
function pos(tag, x) { if (!(Number.isInteger(x) && x > 0)) fail(tag + ": tam sayı değil: " + x); }

var DUMP = "JSON.stringify(ALL().map(function (m) { return m.map(function (j) { return j.map(function (t) {" +
  " return { k: t.k, ans: t.ans, n: t.n, r: t.r, D: t.D, P: t.P, N: t.N, kk: t.kk, tier: t.tier," +
  " text: [t.say, t.ask].concat(t.hs, t.data || [], t.q || [], t.line || []).join('|')," +
  " pays: t.cards && t.cards.map(function (c) { return c.pay; }) }; }); }); }))";

function numbers(lang) {
  for (var seed = 1; seed <= 300; seed++) {
    var all = JSON.parse(run("st = newState(); st.seed = " + seed + "; " + DUMP));
    all.forEach(function (m, i) { m.forEach(function (j, jj) { j.forEach(function (t, tier) {
      var tag = lang + " tohum " + seed + " masa " + i + " görev " + jj + " kademe " + tier;
      if (t.tier !== tier) fail(tag + ": kademe etiketi yanlış");
      if (t.k === "okl") { pos(tag + " yarıçap", t.r); if (t.D !== 2 * t.r) fail(tag + ": çap ≠ 2 × yarıçap"); }
      else if (t.k !== "sort") pos(tag + " cevap", t.ans);
      if (t.k === "pay") { pos(tag + " n", t.n); if ((3 * t.r * t.r) % t.n && !t.P) fail(tag + ": bölme tam değil"); }
      if (t.k === "pay" && t.P && 3 * t.r * t.r !== t.n * t.P) fail(tag + ": P × n ≠ alan");
      if (t.k === "num" && t.ans !== t.N * t.kk * t.kk) fail(tag + ": oran cevabı yanlış");
      if (t.pays) {
        t.pays.forEach(function (p) { pos(tag + " pay", p); });
        if (new Set(t.pays).size !== 4) fail(tag + ": paylar aynı");
      }
      bad(tag, t.text);
    }); }); });
  }
}

/* Sayılar dilden bağımsız olmalı: aynı tohum, iki dilde aynı cevaplar */
function sameNumbers() {
  var ans = "JSON.stringify(ALL().map(function (m) { return m.map(function (j) { return j.map(" +
    "function (t) { return [t.ans, t.r, t.n]; }); }); }))";
  run("LANG = 'tr'; applyLang(); st = newState(); st.seed = 7;");
  var a = run(ans);
  run("LANG = 'en'; applyLang(); st.all = null;");
  if (a !== run(ans)) fail("Sayılar iki dilde farklı");
  if (a !== (run("st.all = null;"), run(ans))) fail("Aynı tohum aynı sayıları üretmedi");
}

function screens(lang) {
  run("st = newState(); st.seed = 99; st.kdone = true; st.cur = 5; st.stars = [3, 2, 3, 1, 3];" +
    "st.deft = [0, 1, 2, 3, 4]; st.hard = [{ s: 0, k: 'pay', w: 2, h: 2 }];");
  ["title", "map", "end"].forEach(function (s) { bad(lang + " ekran " + s, run("st.s = '" + s + "'; V." + s + "()"));
      });
  run("st.s = 'task'; st.cur = 2;");
  for (var m = 0; m < 5; m++) {
    for (var d = 0; d < 2; d++) {
      bad(lang + " masa " + m + " diyalog " + d, run("st.sel = " + m + "; st.tk = [tierOf(" + m + ", 0, START(" + m +
        "))]; st.stage = 'dlg'; st.di = " + d + "; V.task()"));
    }
    for (var j = 0; j < run("NT[" + m + "]"); j++) {
      for (var t = 0; t < 3; t++) {
        [false, true].forEach(function (pd) {
          bad(lang + " masa " + m + " görev " + j + " kademe " + t, run("st.sel = " + m + "; st.tk = [tierOf(" + m +
            ", 0, START(" + m + "))]; st.tk[" + j + "] = tierOf(" + m + ", " + j + ", " + t + "); st.ti = " + j +
            "; st.stage = 'task'; st.pd = " + pd + "; V.task()"));
        });
      }
    }
    bad(lang + " masa " + m + " defter", run("st.sel = " + m + "; st.stage = 'done'; V.task()"));
  }
  run("st.sel = 3; st.stage = 'pis';");
  bad(lang + " pişirme", run("V.task()"));
  for (var k = 0; k <= 6; k++) {
    bad(lang + " keşif " + k, run("st.sel = -1; st.stage = 'kesif'; st.kn = " + k + "; V.task()"));
    bad(lang + " keşif ipucu " + k, run("kHint()"));
  }
}

function interactions(lang) {
  ["title", "map", "end"].forEach(function (s) {
    try { run("st.s = '" + s + "'; A." + s + " && A." + s + "()"); } catch (e) { fail(lang + " A." + s + ": " +
        e.message); }
  });
  try {
    run("st.sel = -1; st.stage = 'kesif'; st.kn = 0; st.cnt = 0; st.occ = {}; A.task()");
    for (var q = 1; q <= 6; q++) run("st.kn = " + q + "; kUI()");
  } catch (e) { fail(lang + " keşif: " + e.message); }
  for (var mm = 0; mm < 5; mm++) {
    for (var jj = 0; jj < run("NT[" + mm + "]"); jj++) {
      try {
        run("st.sel = " + mm + "; st.tk = [tierOf(" + mm + ", 0, START(" + mm + "))]; st.tk[" + jj + "] = tierOf(" +
          mm + ", " + jj + ", 1); st.ti = " + jj + "; st.stage = 'task'; st.pd = false; A.task()");
      } catch (e) { fail(lang + " A.task masa " + mm + " görev " + jj + ": " + e.message); }
    }
  }
}

["tr", "en"].forEach(function (lang) {
  curLang = lang;
  run("LANG = '" + lang + "'; applyLang();");
  numbers(lang);
  screens(lang);
  interactions(lang);
});
curLang = "tr";
sameNumbers();

/* Dil değiştirme: görev ortasında setLang çalışmalı, kayıtlı kartlar indeks olarak tutulmalı */
try {
  run("LANG = 'tr'; applyLang(); st = newState(); st.seed = 5; startMasa(2); st.stage = 'task';");
  run("setLang('en'); setLang('tr');");
  if (run("typeof st.deft[0]") !== "undefined") fail("deft başlangıçta boş olmalı");
} catch (e) { fail("setLang: " + e.message); }

/* Kayıt: depolama kapalıysa oyun yine çalışır */
function closed() { throw new Error("kapalı"); }
ctx.localStorage = { getItem: closed, setItem: closed, removeItem: closed };
try { run("saveGame(); loadGame(); clearGame(); loadFs(); cycleFs(); loadLang();"); }
catch (e) { fail("Depolama kapalıyken hata: " + e.message); }

/* Dosya sınırları: 20 KB ve 120 karakter */
var skip = { assets: 1, ".git": 1, node_modules: 1 };
(function walk(dir) {
  fs.readdirSync(dir).forEach(function (n) {
    var p = path.join(dir, n), rel = path.relative(root, p);
    if (skip[n]) return;
    if (fs.statSync(p).isDirectory()) { walk(p); return; }
    if (!/\.(js|css|html|md)$/.test(n) && n !== "LICENSE") return;
    var txt = fs.readFileSync(p, "utf8");
    if (Buffer.byteLength(txt) > 20480) fail(rel + ": 20 KB'ı aşıyor");
    txt.split("\n").forEach(function (l, i) {
      if (l.length > 120) fail(rel + ":" + (i + 1) + " 120 karakteri aşıyor");
    });
  });
})(root);

if (fails.length) {
  console.log("BAŞARISIZ (" + fails.length + "):");
  fails.slice(0, 30).forEach(function (f) { console.log(" - " + f); });
  process.exit(1);
}
console.log("Duman testi geçti: iki dil, 300 tohum, tüm ekranlar ve görev türleri temiz.");
