/* Wspólny quiz dla stron z gramatyką. Strona musi mieć elementy: licznik, pasek,
   pytanie, odpowiedzi, komentarz, dalej (skopiuj blok z present-simple.html).

   uruchomQuiz({ pytania: [...], prog: 6, dobrze: "tekst", slabo: "tekst" });
   Pytanie z wyborem:    { q: "She ______ .", o: ["work", "works"], ok: 1, w: "wyjaśnienie" }
   Pytanie z wpisywaniem: { q: "She ______ (work).", wpisz: ["works"], w: "wyjaśnienie" }
   Kilka quizów na jednej stronie: dodaj pusty <div id="quiz-a2"></div>
   i podaj gdzie: "quiz-a2" oraz nazwa: "Sprawdź się · A2".
   W „wpisz” podaj wszystkie poprawne wersje; pierwsza jest pokazywana jako wzór. */
window.uruchomQuiz = function (cfg) {
  var P = cfg.pytania, i = 0, punkty = 0, bledy = [];
  var box = cfg.gdzie ? document.getElementById(cfg.gdzie) : null;
  if (box) {
    box.className = "quiz";
    box.innerHTML = '<div class="q-gora"><span class="label"></span><span class="muted" data-q="licznik"></span></div>' +
      '<div class="progress" aria-hidden="true"><div data-q="pasek" style="width:0"></div></div>' +
      '<p class="q" data-q="pytanie"></p><div class="opts" data-q="odpowiedzi"></div>' +
      '<p class="fb" data-q="komentarz" hidden aria-live="polite"></p>' +
      '<div><button type="button" class="btn pri" data-q="dalej" hidden>Dalej</button></div>';
    box.querySelector(".label").textContent = cfg.nazwa || "Sprawdź się";
  }
  function id(n) { return box ? box.querySelector('[data-q="' + n + '"]') : document.getElementById(n); }
  var el = { licznik: id("licznik"), pasek: id("pasek"), pytanie: id("pytanie"),
    odp: id("odpowiedzi"), kom: id("komentarz"), dalej: id("dalej") };

  function norm(t) {
    return t.toLowerCase().replace(/[\u2018\u2019`´]/g, "'").replace(/[.!?]+\s*$/, "").replace(/\s+/g, " ").trim();
  }
  function wzor(p) { return p.wpisz ? p.wpisz[0] : p.o[p.ok]; }

  function pokaz(ustawFokus) {
    var p = P[i], pole;
    el.licznik.textContent = "Pytanie " + (i + 1) + " z " + P.length;
    el.pasek.style.width = (i / P.length * 100) + "%";
    el.pytanie.textContent = p.q;
    el.odp.textContent = "";
    el.kom.hidden = true;
    el.dalej.hidden = true;
    if (p.wpisz) {
      var f = document.createElement("form"), b = document.createElement("button");
      f.className = "wpis";
      pole = document.createElement("input");
      pole.type = "text";
      pole.placeholder = "Wpisz brakujące słowa";
      pole.setAttribute("aria-label", "Brakujące słowa");
      pole.setAttribute("lang", "en");
      pole.setAttribute("autocomplete", "off");
      pole.setAttribute("autocapitalize", "off");
      pole.setAttribute("autocorrect", "off");
      pole.spellcheck = false;
      b.type = "submit";
      b.textContent = "Sprawdź";
      f.appendChild(pole);
      f.appendChild(b);
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (pole.disabled || !norm(pole.value)) { pole.focus(); return; }
        var ok = p.wpisz.some(function (x) { return norm(x) === norm(pole.value); });
        pole.disabled = b.disabled = true;
        pole.className = ok ? "is-right" : "is-wrong";
        ocen(ok);
      });
      el.odp.appendChild(f);
    } else {
      p.o.forEach(function (tekst, n) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = tekst;
        b.addEventListener("click", function () {
          Array.prototype.forEach.call(el.odp.children, function (x, k) {
            x.disabled = true;
            if (k === p.ok) x.className = "is-right";
            else if (k === n) x.className = "is-wrong";
          });
          ocen(n === p.ok);
        });
        el.odp.appendChild(b);
      });
    }
    if (ustawFokus) (pole || el.odp.querySelector("button")).focus();
  }

  function ocen(ok) {
    var p = P[i];
    if (ok) { punkty++; if (window.dzwiekDobrze) dzwiekDobrze(); }
    else bledy.push(p);
    el.kom.className = "fb " + (ok ? "ok" : "bad");
    el.kom.textContent = (ok ? "Dobrze! " : "Niestety nie. Poprawnie: " + wzor(p) + ". ") + p.w;
    el.kom.hidden = false;
    el.dalej.textContent = i + 1 < P.length ? "Dalej" : "Zobacz wynik";
    el.dalej.hidden = false;
    el.dalej.focus();
  }

  function wynik() {
    var ok = punkty >= cfg.prog;
    el.licznik.textContent = "Koniec";
    el.pasek.style.width = "100%";
    el.pytanie.textContent = "Twój wynik: " + punkty + " / " + P.length;
    el.odp.textContent = "";
    if (bledy.length) {
      var d = document.createElement("div"), h = document.createElement("b"), u = document.createElement("ul");
      h.textContent = "Do powtórki";
      bledy.forEach(function (p) {
        var li = document.createElement("li"), s = document.createElement("span");
        li.appendChild(document.createTextNode(p.q + " → "));
        s.className = "right";
        s.textContent = wzor(p);
        li.appendChild(s);
        u.appendChild(li);
      });
      d.className = "powtorka";
      d.appendChild(h);
      d.appendChild(u);
      el.odp.appendChild(d);
    }
    el.kom.className = "fb " + (ok ? "ok" : "bad");
    el.kom.textContent = ok ? cfg.dobrze : cfg.slabo;
    el.kom.hidden = false;
    el.dalej.textContent = "Spróbuj jeszcze raz";
    el.dalej.hidden = false;
  }

  el.dalej.addEventListener("click", function () {
    if (i >= P.length) { i = 0; punkty = 0; bledy = []; pokaz(true); return; }
    i++;
    if (i < P.length) pokaz(true); else wynik();
  });
  pokaz(false);
};
