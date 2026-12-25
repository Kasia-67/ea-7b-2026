// Rozwijane „Więcej” na stronach gramatyki.
// Przycisk .przelacz-wiecej rozwija lub zwija wszystkie szczegóły naraz.
// Link do miejsca schowanego w „Więcej” (np. #wymowa) sam je rozwija.
(function () {
  var wszystkie = Array.prototype.slice.call(document.querySelectorAll("details.wiecej"));
  var przyciski = Array.prototype.slice.call(document.querySelectorAll(".przelacz-wiecej"));
  if (!wszystkie.length) { przyciski.forEach(function (b) { b.hidden = true; }); return; }

  function odswiez() {
    var otwarte = wszystkie.every(function (d) { return d.open; });
    przyciski.forEach(function (b) {
      b.textContent = otwarte ? "Zwiń wszystkie szczegóły" : "Rozwiń wszystkie szczegóły (" + wszystkie.length + ")";
      b.setAttribute("aria-pressed", otwarte ? "true" : "false");
    });
  }
  przyciski.forEach(function (b) {
    b.addEventListener("click", function () {
      var otworz = !wszystkie.every(function (d) { return d.open; });
      wszystkie.forEach(function (d) { d.open = otworz; });
      odswiez();
    });
  });
  wszystkie.forEach(function (d) { d.addEventListener("toggle", odswiez); });

  function otworzCel() {
    if (!location.hash) return;
    var cel;
    try { cel = document.querySelector(location.hash); } catch (e) { return; }
    var d = cel && cel.closest ? cel.closest("details.wiecej") : null;
    if (d && !d.open) { d.open = true; cel.scrollIntoView(); }
  }
  window.addEventListener("hashchange", otworzCel);
  otworzCel();
  odswiez();
})();
