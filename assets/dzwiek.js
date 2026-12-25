/* Przyjazny dzwonek po prawidłowej odpowiedzi – wspólny dla Słówek i quizów z gramatyki.
   Użycie: dzwiekDobrze(); */
(function () {
  var ctx = null;

  function nuta(hz, start, czas, glosnosc) {
    // Ton podstawowy + cichsza oktawa wyżej = brzmienie małego dzwonka.
    [[1, 1], [2, 0.25]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = hz * h[0];
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(glosnosc * h[1], start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + czas);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(start);
      o.stop(start + czas + 0.05);
    });
  }

  function graj() {
    var t = ctx.currentTime + 0.02;
    nuta(523.25, t, 0.35, 0.28);        // C
    nuta(659.25, t + 0.09, 0.4, 0.28);  // E
    nuta(783.99, t + 0.18, 0.7, 0.32);  // G
  }

  window.dzwiekDobrze = function () {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "running") graj();
      else ctx.resume().then(graj, function () {});
    } catch (e) { /* brak dźwięku nie może przerwać ćwiczenia */ }
  };
})();
