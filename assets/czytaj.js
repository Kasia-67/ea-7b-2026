// Czytanie treści lekcji na głos.
//
// Przycisk „Czytaj całą lekcję” pod wstępem i „Czytaj ten poziom” przy każdym
// poziomie (.poziom). Polskie wyjaśnienia czyta głos polski, angielskie
// przykłady – głos angielski w akcencie wybranym w Słówkach (🇬🇧 / 🇺🇸).
// Język każdego kawałka tekstu rozpoznajemy po słowach; element z atrybutem
// lang="en" albo lang="pl" zawsze wygrywa. Przekreślone błędne zdania (.wrong)
// czytamy z zapowiedzią „Źle:”, poprawne (.right) z „Dobrze:”.
// Pomijamy quizy, menu, paski nawigacji i zwinięte „Więcej”.
// Wymaga assets/glos.js (wybór głosu).
(function () {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  var artykul = document.querySelector("article.main");
  if (!artykul) return;

  // ---------- Rozpoznawanie języka ----------
  var EN = toSet("the a an you he she it we they me him us them is are was were be been being am have has had do does did don't doesn't didn't isn't aren't wasn't weren't won't can't couldn't wouldn't not used use would will shall can could may might must should of in on at for with from by about my your his her its our their this that these those there here when every always never often usually sometimes get got getting go goes went gone come came play played playing live lived living like liked love have so and but or if what where who why how now still any more no longer than then just already yet ever again very too also only all some many much one two three day days year years time people kids kid child children school home house work job car dog cat book books summer night morning evening every each tell told said say says ask asked make made take took know knew think thought want wanted need see saw look looks seem walk walked swim cycle drink smoke wake read write speak talk phone stories story garden sweets keys tea coffee window hours long hair bike football chess piano rain cold early late up out off back down over after before during while since until ago last next yes ok okay well good bad big small new old young little lot lots full");
  var PL = toSet("i w we z ze na do po nie jest są sa był była było byli czy tak albo lub oraz że ze gdy jak co kto tylko już juz też tez bez przez dla od o a ale więc wiec teraz kiedy kiedyś kiedys zawsze nigdy forma formy stan stany nawyk nawyki czasownik czasowniki wymowa pisownia budowa pytanie pytania przeczenie twierdzenie przykład przyklad zdanie zdania poziom temat uwaga zobacz formalnie typowe zwykle bardzo raz razy dawny dawne dawna mowie piszemy stoi znaczy znaczenie więcej wiecej gdzie kto kim mamy mieli mieć miec robić robic robi robił robil to sie się jego jej ich nas nim nią nia ten ta te tego tej tym tych także takze np części czesc część użycia uzycia ściąga sciaga źle zle dobrze błędy bledy częste czeste porównanie porownanie zapamiętaj zapamietaj sytuacja konstrukcja przyimek rzeczownik osoba osoby kto zdanie zasada styl literacki rzadki rzadka trwa trwał trwal powtarzało powtarzalo minął minal jeden jedna długi dlugi długo dlugo ile mówisz mowisz podajesz pasuje działa dziala możliwe mozliwe");
  function toSet(t) { var o = {}; t.split(" ").forEach(function (w) { o[w] = 1; }); return o; }
  var POLSKIE_LITERY = /[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/;
  var POLSKA_KONCOWKA = /(szcz|rz|cz|sz|dz)|(ow[aeyi]|ych|ami|ach|emy|esz|cie|ego|ej|ość|nie|owi)$/;

  function ocen(tekst) {
    var slowa = tekst.match(/[A-Za-zĄ-ž']+/g) || [];
    var en = 0, pl = 0;
    slowa.forEach(function (s) {
      if (POLSKIE_LITERY.test(s)) { pl += 1.5; return; }
      if (s === "I") { en += 2; return; }
      var m = s.toLowerCase();
      if (m === "i") { pl++; return; }
      if (EN[m]) en++;
      else if (PL[m]) pl++;
      else if (POLSKA_KONCOWKA.test(m)) pl += 0.5;
    });
    if (en > pl) return "en";
    if (pl > en) return "pl";
    return null; // nie wiadomo – zdecyduje sąsiedztwo
  }

  // ---------- Zbieranie tekstu do przeczytania ----------
  var POMIN = ".quiz, nav, .skala, .skala-pod, .sciezka, button, script, style, .skip, [aria-hidden='true'], summary, details:not([open]) > .wiecej-tresc, thead, .crumbs, .chip";
  var BLOK = "h1, h2, h3, h4, p, li, tr, .card, .ex";

  function bloki(korzen, wynik) {
    if (korzen.nodeType !== 1 || korzen.matches(POMIN)) return wynik;
    if (korzen.matches(BLOK) && !korzen.querySelector(BLOK.replace(/, \.ex$/, ""))) { wynik.push(korzen); return wynik; }
    if (korzen.matches(".card, tr")) { wynik.push(korzen); return wynik; }
    Array.prototype.forEach.call(korzen.children, function (d) { bloki(d, wynik); });
    return wynik;
  }

  // Kawałki tekstu z wymuszonym lub domyślnym językiem.
  function kawalki(el) {
    var out = [];
    function idz(w, wymuszony) {
      if (w.nodeType === 3) {
        var t = w.nodeValue.replace(/\s+/g, " ");
        if (!t.trim()) return;
        // Dzielimy przy dwukropku, myślniku, strzałce i nawiasach,
        // bo tam najczęściej zmienia się język („też dobrze: I lived…”).
        var czesci = wymuszony ? [t] : t.replace(/(:\s|\s[–→]\s|[()])/g, "$1\u0001").split("\u0001");
        czesci.forEach(function (c) { if (c) out.push({ t: c, lang: wymuszony || null }); });
        return;
      }
      if (w.nodeType !== 1 || w.matches(POMIN)) return;
      var lang = w.getAttribute("lang");
      var wym = lang ? lang.slice(0, 2) : wymuszony;
      if (w.classList.contains("wrong")) out.push({ t: " Źle: ", lang: "pl" });
      if (w.classList.contains("right")) out.push({ t: " Dobrze: ", lang: "pl" });
      var blokowy = /^(TD|TH)$/.test(w.tagName) || (el.classList.contains("card") && w.parentNode === el);
      Array.prototype.forEach.call(w.childNodes, function (d) { idz(d, wym); });
      if (blokowy) out.push({ t: "", lang: null, pauza: true });
    }
    Array.prototype.forEach.call(el.childNodes, function (d) { idz(d, null); });
    return out;
  }

  function wypowiedzi(el) {
    var k = kawalki(el);
    // 1) ocena języka każdego kawałka
    k.forEach(function (x) { if (!x.lang && !x.pauza) x.lang = ocen(x.t); });
    // 2) nieznane bierzemy od sąsiada: najpierw z lewej, potem z prawej
    for (var i = 0; i < k.length; i++) if (!k[i].lang && !k[i].pauza) {
      for (var j = i - 1; j >= 0 && !k[i].lang; j--) if (k[j].pauza) break; else if (k[j].lang) k[i].lang = k[j].lang;
      for (j = i + 1; j < k.length && !k[i].lang; j++) if (k[j].pauza) break; else if (k[j].lang) k[i].lang = k[j].lang;
      if (!k[i].lang) k[i].lang = "pl";
    }
    // 3) sklejanie sąsiednich kawałków w tym samym języku
    var w = [], biez = null;
    k.forEach(function (x) {
      if (x.pauza) { biez = null; return; }
      if (biez && biez.lang === x.lang) biez.t += x.t;
      else { biez = { t: x.t, lang: x.lang, el: el }; w.push(biez); }
    });
    // 4) sam znak przestankowy dołącz do poprzedniego, długie dziel na zdania
    var gotowe = [];
    w.forEach(function (x) {
      var t = x.t.replace(/\s+/g, " ").trim();
      if (!t) return;
      if (!/[A-Za-zĄ-ż0-9]/.test(t)) { if (gotowe.length) gotowe[gotowe.length - 1].t += t; return; }
      t.replace(/([.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/g, "$1\n").split("\n").forEach(function (z) { gotowe.push({ t: z, lang: x.lang, el: el }); });
    });
    return gotowe;
  }

  // ---------- Odtwarzanie ----------
  var kolejka = [], nr = 0, gra = false, wstrzymane = false, aktualne = null, podswietlony = null;
  var akcent = "en-GB";
  try { akcent = (JSON.parse(localStorage.getItem("slowka_v2")) || {}).acc || akcent; } catch (e) {}

  var pasek = document.createElement("div");
  pasek.className = "czytnik";
  pasek.hidden = true;
  pasek.setAttribute("role", "region");
  pasek.setAttribute("aria-label", "Czytanie na głos");
  pasek.innerHTML = '<span class="czytnik-co" aria-live="polite"></span>' +
    '<button type="button" class="czytnik-pauza">Pauza</button>' +
    '<button type="button" class="czytnik-stop">Zakończ</button>';
  document.body.appendChild(pasek);
  var elCo = pasek.querySelector(".czytnik-co"), elPauza = pasek.querySelector(".czytnik-pauza");

  function podswietl(el) {
    if (podswietlony === el) return;
    if (podswietlony) podswietlony.classList.remove("czytane");
    podswietlony = el;
    if (el) {
      el.classList.add("czytane");
      var r = el.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight - 90) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  function mow() {
    if (!gra || wstrzymane) return;
    if (nr >= kolejka.length) { zakoncz(); return; }
    var x = kolejka[nr];
    podswietl(x.el);
    var u = new SpeechSynthesisUtterance(x.t);
    var g = window.glosDla ? window.glosDla(x.lang, akcent) : null;
    u.lang = g ? g.lang : (x.lang === "en" ? akcent : "pl-PL");
    if (g) u.voice = g;
    u.rate = x.lang === "en" ? 0.9 : 1;
    u.onend = function () { if (aktualne !== u) return; nr++; mow(); };
    u.onerror = function (e) { if (aktualne !== u || e.error === "interrupted" || e.error === "canceled") return; nr++; mow(); };
    aktualne = u;
    speechSynthesis.speak(u);
  }

  function start(korzenie, opis) {
    zakoncz();
    kolejka = [];
    korzenie.forEach(function (k) { bloki(k, []).forEach(function (b) { kolejka = kolejka.concat(wypowiedzi(b)); }); });
    if (!kolejka.length) return;
    nr = 0; gra = true; wstrzymane = false;
    elCo.textContent = "Czytam: " + opis;
    elPauza.textContent = "Pauza";
    pasek.hidden = false;
    speechSynthesis.cancel();
    (window.gdyGlosyGotowe || function (f) { f(); })(mow);
  }

  function zakoncz() {
    gra = false; wstrzymane = false; aktualne = null;
    try { speechSynthesis.cancel(); } catch (e) {}
    podswietl(null);
    pasek.hidden = true;
  }

  elPauza.addEventListener("click", function () {
    if (!gra) return;
    if (wstrzymane) { wstrzymane = false; elPauza.textContent = "Pauza"; mow(); }
    else { wstrzymane = true; aktualne = null; speechSynthesis.cancel(); elPauza.textContent = "Czytaj dalej"; }
  });
  pasek.querySelector(".czytnik-stop").addEventListener("click", zakoncz);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && gra) zakoncz(); });
  window.addEventListener("pagehide", zakoncz);

  // ---------- Przyciski ----------
  var IKONA = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>';
  function przycisk(tekst, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "czytaj-btn";
    b.innerHTML = IKONA + "<span></span>";
    b.querySelector("span").textContent = tekst;
    b.addEventListener("click", fn);
    return b;
  }

  // Cała lekcja: pod wstępem (.lead) albo pod tytułem.
  var wstep = artykul.querySelector(".lead") || artykul.querySelector("h1");
  if (wstep) {
    var tytul = (artykul.querySelector("h1") || {}).textContent || "lekcja";
    wstep.insertAdjacentElement("afterend", przycisk("Czytaj całą lekcję", function () {
      start([artykul], tytul.trim());
    }));
  }

  // Każdy poziom: od nagłówka .poziom do następnego .poziom (albo do ściągi).
  var poziomy = Array.prototype.slice.call(artykul.querySelectorAll(".poziom"));
  poziomy.forEach(function (p) {
    var nazwa = (p.querySelector("h2") || p).textContent.replace(/\s+/g, " ").trim();
    p.appendChild(przycisk("Czytaj ten poziom", function () {
      var zakres = [p];
      for (var n = p.nextElementSibling; n && !n.matches(".poziom, #sciaga"); n = n.nextElementSibling) zakres.push(n);
      start(zakres, nazwa);
    }));
  });
})();
