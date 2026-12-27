"use strict";
/* 02 Veri: görseller, masalar, diyaloglar (iki dilli). buildData() dil değişince yeniden çağrılır. */
var IM = {
  map: "assets/image-01.webp",
  ch: ["assets/image-02.webp", "assets/image-03.webp", "assets/image-04.webp",
    "assets/image-05.webp", "assets/image-06.webp"],
  lk: ["assets/image-07.webp", "assets/image-08.webp", "assets/image-09.webp",
    "assets/image-10.webp", "assets/image-11.webp"],
  op: ["assets/image-12.webp", "assets/image-13.webp", "assets/image-14.webp",
    "assets/image-15.webp", "assets/image-16.webp"]
};
var OB = {
  sac: "assets/image-17.webp", y0: "assets/image-18.webp", y1: "assets/image-19.webp",
  y2: "assets/image-20.webp", ok: "assets/image-21.webp", pg: "assets/image-22.webp",
  tz: "assets/image-23.webp", tb: "assets/image-24.webp", un: "assets/image-25.webp"
};
var AR = { sac: 1.1433, y0: 1.01, y1: 1.0233, y2: 1.02, ok: 13.3333, pg: 6.7742,
  tz: 1.031, tb: 1.2264, un: 1.1429 };
/* Yeni görsel grupları: dosyalar assets/ klasöründeyse true, yoksa false (false iken hiç istek
   atılmaz, yedek çizimler ve emojiler kullanılır). yildiz_dolu, yildiz_gumus, yildiz_bos henüz yok. */
var NEWIMG = {
  merve: true, tabak: true, rozet: true, yildiz: false, baslik: true, defter: true, koylu: true
};
var U = 11.6, KS = 2.8;
var NT = [2, 1, 2, 1, 2];
var CARD_KEYS = ["Yuwka", "Mayasız ekmek", "Oklava", "Sac ve pişirgeç", "İmece"];   /* eski kayıtlar için */
var NM, INTRO, M, KL, SRC, KIND_TXT, KIND_HINT, FSN;

function buildData() {
  FSN = [tx("küçük", "small"), tx("orta", "medium"), tx("büyük", "large")];
  NM = [tx("Ayşe Teyze", "Aunt Ayşe"), tx("Hatice Abla", "Hatice"), tx("Muhtar Amca", "Uncle Muhtar"),
    tx("Zeynep", "Zeynep"), tx("Merve Usta", "Chef Merve")];
  KL = { okl: tx("oklavayla yarıçap bulma", "finding the radius with the rolling pin"),
    pay: tx("payın alanı ve kişi sayısı", "area of one share and number of people"),
    sort: tx("payları sıralama", "ordering the shares"),
    num: tx("yarıçap katlanınca kişi sayısı", "number of people when the radius grows"),
    fix: tx("hatalı işlemi bulma", "finding the mistake") };
  SRC = tx("Alyakut ve Küçükkömürler (2018); UNESCO somut olmayan kültürel miras listesi.",
    "Alyakut and Küçükkömürler (2018); UNESCO Intangible Cultural Heritage list.");
  KIND_TXT = [tx("kırmızı çizgili yaylı ▲ dilimin", "red striped-arc ▲ slice"),
    tx("mavi noktalı yaylı ▼ dilimin", "blue dotted-arc ▼ slice")];
  KIND_HINT = tx("Dilimin yay desenine uygun izi bul.", "Find the spot that matches the slice’s arc pattern.");
  INTRO = [
    [4, tx("Hoş geldin çırak! Köyde şenlik var. Yufka ortak yenir, herkes eşit pay alır.",
      "Welcome, apprentice! There is a festival in the village. Yufka is eaten together, and everyone " +
      "gets an equal share.")],
    [4, tx("Yufka çok incedir, 1-2 mm kadar. Onu düz bir daire gibi düşünür, bir yüzünün alanına bakarız.",
      "Yufka is very thin, only 1-2 mm. We think of it as a flat circle and look at the area of one side.")],
    [4, tx("Gel tezgâhıma, yufkanın alanını nasıl bulduğumuzu birlikte keşfedelim.",
      "Come to my yufka stand, and let’s discover together how we find the area of yufka.")]
  ];
  M = [
    { n: tx("Ayşe Teyze’nin Masası", "Aunt Ayşe’s Table"), ch: 0, pr: 8, x: 23, y: 23, cx: 35, cy: 38,
      c: ["Yuwka",
        tx("Yufka sözü Orta Asya Türkçesindeki “yuwka”dan gelir, yumuşak ve nazik anlamına gelir.",
        "The word yufka comes from “yuwka” in Central Asian Turkic, which means soft and gentle.")],
      thx: tx("Ayşe Teyze: “Eline sağlık çırağım, herkese eşit pay düştü!”",
        "Aunt Ayşe: “Well done, apprentice, everyone got an equal share!”"),
      dlg: [
        [0, tx("Merve Usta, yufka sözü eskiden “yuwka” diye söylenirmiş, yumuşak ve nazik demekmiş!",
          "Chef Merve, they say yufka used to be called “yuwka”, which means soft and gentle!")],
        [4, tx("Doğru! Yufka nazikçe paylaşılır. Bugün kimse eksik kalmasın.",
          "Right! Yufka is shared gently. Let no one go without today.")],
        [0, tx("Çapı {D} cm olan yufkayı açalım. Sonra bu yufkanın bir yüzünü, alanları eşit olacak " +
          "şekilde kişilere bölelim. (π=3 olarak hesaplayalım.)",
          "Let’s roll out a yufka with a diameter of {D} cm. Then let’s divide one side of this yufka " +
          "among people so that the areas are equal. (Let’s use π = 3.)")]
      ] },
    { n: tx("Hatice Abla’nın Masası", "Hatice’s Table"), ch: 1, pr: 8, x: 78.5, y: 28, cx: 65, cy: 41,
      c: [tx("Mayasız ekmek", "Yeast-free bread"),
        tx("Yufka mayasız yapılır ve uzun süre dayanır. Göçebe yaşamda çok işe yarardı.",
          "Yufka is made without yeast and keeps for a long time. It was very useful in nomadic life.")],
      thx: tx("Hatice Abla: “Sağ ol, her masanın payını doğru sıraladın!”",
        "Hatice: “Thank you, you ordered every table correctly!”"),
      dlg: [
        [1, tx("Eskiden göçerken de yufka yapardık. Mayasız olduğu için uzun süre bozulmaz, " +
          "yolculukta bizimle gelirdi.",
          "In the old days we made yufka when we moved camp too. It is made without yeast, so it keeps " +
          "for a long time and travelled with us.")],
        [4, tx("Uzun yolda yufka herkese yetmeli. Biz de bugün dört masada bir kişiye düşen alanı " +
          "karşılaştıralım.",
          "On a long journey, yufka has to be enough for everyone. Today, let’s compare the area each " +
          "person gets at four tables.")],
        [1, tx("Dört masada da yufka, alanları eşit olacak şekilde kişilere bölünüyor. Her masada bir kişiye " +
          "düşen yufka alanı birbirinden farklı. Bir kişiye düşen alanı küçükten büyüğe sıralayalım. " +
          "(π=3 olarak hesaplayalım.)",
          "At all four tables the yufka is divided among people so that the areas are equal. The area each " +
          "person gets is different at every table. Let’s order the area each person gets from smallest " +
          "to largest. (Let’s use π = 3.)")]
      ] },
    { n: tx("Muhtar Amca’nın Masası", "Uncle Muhtar’s Table"), ch: 2, pr: 8, x: 15.5, y: 54, cx: 27, cy: 63,
      c: [tx("Oklava", "Rolling pin"), tx("Dinlenmiş hamur, oklavayla istenen kalınlık ve büyüklükte açılır.",
        "Rested dough is rolled out with a rolling pin to the thickness and size you want.")],
      thx: tx("Muhtar Amca: “Misafirlerin hepsi doydu, eline sağlık!”",
        "Uncle Muhtar: “All the guests are full, well done!”"),
      dlg: [
        [2, tx("Usta, dinlenmiş hamuru oklavayla istenen büyüklükte açar.",
          "A chef rolls out rested dough with a rolling pin to the size they want.")],
        [4, tx("Büyük yufka, küçüğünden çok daha fazla kişiye yeter. Ne kadar fazla olduğunu hesaplayalım!",
          "A big yufka feeds many more people than a small one. Let’s calculate how many more!")],
        [2, tx("Köye misafir geldi. Ev yufkası {N} kişiye yetiyor. Yarıçapı iki katına çıkararak yeni " +
          "bir yufka açtık. Her kişiye ev yufkasındaki kadar yufka düşecek. Bu yeni yufka kaç " +
          "kişiye yeter? (π=3 olarak hesaplayalım.)",
          "Guests have come to the village. The home yufka is enough for {N} people. We rolled out a new " +
          "yufka with double the radius. Each person will get as much yufka as from the home yufka. " +
          "How many people is this new yufka enough for? (Let’s use π = 3.)")]
      ] },
    { n: tx("Küçük Zeynep’in Masası", "Little Zeynep’s Table"), ch: 3, pr: 8, x: 87, y: 61, cx: 73, cy: 71,
      c: [tx("Sac ve pişirgeç", "Griddle and turner"),
        tx("Yufka sacda pişerken pişirgeç denen araçla çevrilir.",
          "While yufka cooks on the griddle (sac), it is turned with a tool called a pişirgeç.")],
      thx: tx("Zeynep: “Defterimi düzelttik, yufkam da güzel pişti!”",
        "Zeynep: “We fixed my notes, and my yufka cooked nicely too!”"),
      dlg: [
        [3, tx("Annem yufkayı sacda, pişirgeç denen aletle çeviriyor. Ben de defterime alanı hesapladım " +
          "ama bir yerde hata yapmışım!",
          "My mother turns the yufka on the griddle with a tool called a pişirgeç. I calculated the area " +
          "in my notebook, but I made a mistake somewhere!")],
        [4, tx("Defterine bakalım, bir hata olabilir.", "Let’s look at your notebook, there may be a mistake.")],
        [3, tx("Hatalı sayıya dokun, doğrusunu yaz. (π=3 olarak hesaplayalım.)",
          "Touch the wrong number and write the correct one. (Let’s use π = 3.)")]
      ] },
    { n: tx("Büyük Şenlik Sofrası", "The Big Festival Table"), ch: 4, pr: 8, x: 53.8, y: 84, cx: 62, cy: 93,
      c: [tx("İmece", "İmece (working together)"),
        tx("İnce ekmek yapma ve paylaşma geleneği UNESCO’nun somut olmayan kültürel miras " +
          "listesinde yer alır. Yufka imeceyle, birlikte yapılır.",
          "The tradition of making and sharing thin bread is on UNESCO’s Intangible Cultural Heritage " +
          "list. Yufka is made together, through imece.")],
      thx: tx("Merve Usta: “Bütün köy doyacak, imece böyle olur!”",
        "Chef Merve: “The whole village will be full, that is how imece works!”"),
      dlg: [
        [0, tx("Yufka imeceyle yapılır, komşular yufkayı paylaşır. Bu gelenek UNESCO listesinde bile!",
          "Yufka is made through imece, and neighbours share it. This tradition is even on the UNESCO list!")],
        [4, tx("O yüzden meydana dev bir yufka açtık. Herkes eşit pay alacak.",
          "That is why we rolled out a giant yufka in the square. Everyone will get an equal share.")],
        [4, tx("Meydan yufkasının çapı {D} cm. Her payın alanı {P} cm² olacak. Yufka kaç kişiye " +
          "yeter? (π=3 olarak hesaplayalım.)",
          "The diameter of the festival yufka is {D} cm. Each person’s share will have an area of {P} cm². " +
          "How many people is the yufka enough for? (Let’s use π = 3.)")]
      ] }
  ];
}
