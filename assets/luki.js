/* Teksty z lukami. uruchomLuki({ gdzie: "tekst-1", akapity: ["Maya {live|lives|wyjaśnienie} in Bristol."] });
   Luka: {podpowiedź|poprawne odpowiedzi rozdzielone znakiem ~|wyjaśnienie}. Pierwsza odpowiedź jest wzorem. */
window.uruchomLuki = function (cfg) {
  var box = document.getElementById(cfg.gdzie), luki = [], ostrzezenie = false;
  function el(t, k, txt) { var e = document.createElement(t); if (k) e.className = k; if (txt) e.textContent = txt; return e; }
  function norm(t) { return t.toLowerCase().replace(/[\u2018\u2019`´]/g, "'").replace(/[.!?]+\s*$/, "").replace(/\s+/g, " ").trim(); }

  box.className = "quiz";
  var f = el("form"), tekst = el("div", "luki-tekst"), kom = el("p", "fb"), lista = el("ol", "luki-lista"), rzad = el("div", "luki-rzad");
  var spr = el("button", "btn pri", "Sprawdź odpowiedzi"), znowu = el("button", "btn", "Spróbuj jeszcze raz");
  spr.type = "submit"; znowu.type = "button"; znowu.hidden = true;
  kom.hidden = true; kom.setAttribute("aria-live", "polite"); kom.tabIndex = -1; lista.hidden = true;
  tekst.lang = "en";

  cfg.akapity.forEach(function (a) {
    var p = el("p");
    a.split(/(\{[^}]*\})/).forEach(function (c) {
      if (c[0] !== "{") { p.appendChild(document.createTextNode(c)); return; }
      var m = c.slice(1, -1).split("|"), odp = m[1].split("~").map(function (x) { return x.trim(); });
      var s = el("span", "luka"), i = el("input"), h = el("span", "luka-czas", "(" + m[0] + ")"), w = el("b", "luka-wzor");
      i.type = "text"; i.size = Math.max(10, odp[0].length + 2);
      i.setAttribute("aria-label", "Luka " + (luki.length + 1) + ": " + m[0]);
      ["autocomplete", "autocapitalize", "autocorrect"].forEach(function (x) { i.setAttribute(x, "off"); });
      i.spellcheck = false; w.hidden = true;
      s.appendChild(i); s.appendChild(w); s.appendChild(document.createTextNode(" ")); s.appendChild(h);
      p.appendChild(s);
      luki.push({ i: i, w: w, odp: odp, opis: m[2] });
    });
    tekst.appendChild(p);
  });

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (spr.hidden) return;
    var puste = luki.filter(function (l) { return !norm(l.i.value); });
    if (puste.length && !ostrzezenie) {
      ostrzezenie = true;
      kom.className = "fb bad"; kom.hidden = false;
      kom.textContent = "Puste luki: " + puste.length + ". Uzupełnij je albo kliknij „Sprawdź odpowiedzi” jeszcze raz.";
      puste[0].i.focus();
      return;
    }
    var pkt = 0; lista.textContent = "";
    luki.forEach(function (l) {
      var ok = l.odp.some(function (o) { return norm(o) === norm(l.i.value); });
      if (ok) pkt++;
      l.i.readOnly = true; l.i.className = ok ? "is-right" : "is-wrong";
      if (!ok) { l.w.textContent = " " + l.odp[0]; l.w.hidden = false; }
      var li = el("li"); li.appendChild(el("b", ok ? "right" : "zle", (ok ? "✓ " : "✗ ") + l.odp[0]));
      li.appendChild(document.createTextNode(" – " + l.opis)); lista.appendChild(li);
    });
    var dobrze = pkt >= Math.ceil(luki.length * 0.8);
    kom.className = "fb " + (dobrze ? "ok" : "bad"); kom.hidden = false;
    kom.textContent = "Twój wynik: " + pkt + " / " + luki.length + ". " + (dobrze ? "Świetnie!" : "Przeczytaj wyjaśnienia poniżej i spróbuj jeszcze raz.");
    if (dobrze && window.dzwiekDobrze) dzwiekDobrze();
    lista.hidden = false; spr.hidden = true; znowu.hidden = false; kom.focus();
  });
  znowu.addEventListener("click", function () {
    ostrzezenie = false;
    luki.forEach(function (l) { l.i.value = ""; l.i.readOnly = false; l.i.className = ""; l.w.hidden = true; });
    kom.hidden = lista.hidden = znowu.hidden = true; spr.hidden = false; luki[0].i.focus();
  });
  rzad.appendChild(spr); rzad.appendChild(znowu);
  [tekst, rzad, kom, lista].forEach(function (x) { f.appendChild(x); });
  box.appendChild(f);
};
