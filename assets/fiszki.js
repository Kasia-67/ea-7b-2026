// Karty-fiszki: karta z atrybutem data-tlum po kliknięciu odwraca się
// i pokazuje na drugiej stronie polskie tłumaczenie.
// Użycie: <div class="card" data-tlum="Jestem Ola.">…</div>
// Działa też dla uwag: <div class="uwaga" data-tlum="…">…</div>
(function () {
  var karty = document.querySelectorAll("[data-tlum]");
  Array.prototype.forEach.call(karty, function (k) {
    var przod = document.createElement("div");
    przod.className = "fiszka-strona fiszka-przod";
    while (k.firstChild) przod.appendChild(k.firstChild);
    var wsk = document.createElement("span");
    wsk.className = "fiszka-wsk";
    wsk.setAttribute("aria-hidden", "true");
    wsk.textContent = "↻ Kliknij, aby zobaczyć tłumaczenie";
    przod.appendChild(wsk);

    var tyl = document.createElement("div");
    tyl.className = "fiszka-strona fiszka-tyl";
    tyl.setAttribute("aria-hidden", "true");
    var et = document.createElement("span");
    et.className = "label";
    et.textContent = "Po polsku";
    var tl = document.createElement("span");
    tl.className = "fiszka-tlum";
    tl.textContent = k.getAttribute("data-tlum");
    var wr = document.createElement("span");
    wr.className = "fiszka-wsk";
    wr.setAttribute("aria-hidden", "true");
    wr.textContent = "↻ Kliknij, aby wrócić";
    tyl.appendChild(et);
    tyl.appendChild(tl);
    tyl.appendChild(wr);

    var srodek = document.createElement("div");
    srodek.className = "fiszka-srodek";
    srodek.appendChild(przod);
    srodek.appendChild(tyl);
    k.appendChild(srodek);
    k.classList.add("fiszka");
    k.setAttribute("role", "button");
    k.setAttribute("tabindex", "0");
    k.setAttribute("aria-pressed", "false");
    k.setAttribute("aria-label", ((przod.querySelector("b") || przod).textContent || "").replace(/[:\s]+$/, "") + " – pokaż tłumaczenie");

    function obroc() {
      var teraz = !k.classList.contains("obrocona");
      k.classList.toggle("obrocona", teraz);
      k.setAttribute("aria-pressed", teraz ? "true" : "false");
      tyl.setAttribute("aria-hidden", teraz ? "false" : "true");
      przod.setAttribute("aria-hidden", teraz ? "true" : "false");
    }
    k.addEventListener("click", obroc);
    k.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); obroc(); }
    });
  });
})();
