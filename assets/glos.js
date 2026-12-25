// Czytanie słów po angielsku głosem przeglądarki (Słówka i Częste błędy).
//
// Przeglądarka ładuje listę głosów z opóźnieniem. Gdy jej jeszcze nie ma albo
// w systemie brakuje głosu w wybranym akcencie, czyta domyślnym głosem –
// u nas polskim – i np. „magazine” brzmi jak „magazyn”. Dlatego zawsze
// wybieramy głos angielski: najpierw w wybranym akcencie, potem brytyjski
// lub amerykański, a na końcu jakikolwiek angielski. Gdy lista głosów jeszcze
// się ładuje, czekamy na nią chwilę.
(function () {
  if (!window.speechSynthesis) return;
  var glosy = [];

  function wczytaj() {
    try { glosy = speechSynthesis.getVoices() || []; } catch (e) {}
    return glosy;
  }
  try { wczytaj(); speechSynthesis.addEventListener("voiceschanged", wczytaj); } catch (e) {}

  function jezyk(g) { return (g.lang || "").replace("_", "-").toLowerCase(); }

  // Z kilku pasujących głosów wybierz naturalnie brzmiący, jeśli jest.
  function najlepszy(lista) {
    return lista.filter(function (g) { return /natural|online|google/i.test(g.name); })[0] || lista[0];
  }

  function wybierz(akcent) {
    var a = akcent.toLowerCase();
    var ang = (glosy.length ? glosy : wczytaj()).filter(function (g) { return jezyk(g).indexOf("en") === 0; });
    return najlepszy(ang.filter(function (g) { return jezyk(g) === a; }))
      || najlepszy(ang.filter(function (g) { return jezyk(g) === "en-gb" || jezyk(g) === "en-us"; }))
      || najlepszy(ang)
      || null;
  }

  function czytaj(tekst, akcent, tempo) {
    var u = new SpeechSynthesisUtterance(tekst);
    var g = wybierz(akcent);
    u.lang = g ? g.lang : akcent;
    if (g) u.voice = g;
    u.rate = tempo;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  // Dla czytania treści (assets/czytaj.js): głos dla danego języka.
  // jezyk "en" – angielski w wybranym akcencie, "pl" – polski.
  window.glosDla = function (jezykKod, akcent) {
    if (jezykKod === "en") return wybierz(akcent || "en-GB");
    var lista = (glosy.length ? glosy : wczytaj()).filter(function (g) { return jezyk(g).indexOf(jezykKod) === 0; });
    return najlepszy(lista) || null;
  };
  // Wywołuje fn, gdy lista głosów jest gotowa (najdłużej po 2,5 s).
  window.gdyGlosyGotowe = function (fn) {
    if (wczytaj().length) { fn(); return; }
    var zrobione = false;
    var start = function () {
      if (zrobione) return;
      zrobione = true;
      try { speechSynthesis.removeEventListener("voiceschanged", start); } catch (e) {}
      wczytaj();
      fn();
    };
    speechSynthesis.addEventListener("voiceschanged", start);
    setTimeout(start, 2500);
  };

  window.mowPoAngielsku = function (tekst, akcent, tempo) {
    akcent = akcent || "en-GB";
    tempo = tempo || 0.85;
    try {
      if (wczytaj().length) { czytaj(tekst, akcent, tempo); return; }
      var gotowe = false;
      var start = function () {
        if (gotowe) return;
        gotowe = true;
        try { speechSynthesis.removeEventListener("voiceschanged", start); } catch (e) {}
        wczytaj();
        try { czytaj(tekst, akcent, tempo); } catch (e) {}
      };
      speechSynthesis.addEventListener("voiceschanged", start);
      setTimeout(start, 2500);
    } catch (e) {}
  };
})();
