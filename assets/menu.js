/* Rozwijane menu „Częste błędy”: zamyka się po wyborze, kliknięciu obok i klawiszem Esc. */
(function () {
  var m = document.querySelector(".rozwin");
  if (!m) return;
  document.addEventListener("click", function (e) {
    if (m.open && (!m.contains(e.target) || e.target.closest(".rozwin-lista a"))) m.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary").focus(); }
  });
})();
