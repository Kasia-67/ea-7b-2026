/* Rozwijane menu „Częste błędy”: otwiera się po najechaniu myszką lub kliknięciu, zamyka po wyborze, kliknięciu obok i klawiszem Esc. */
(function () {
  var m = document.querySelector(".rozwin");
  if (!m) return;
  var otwarto = 0, zamknij;
  m.addEventListener("pointerenter", function (e) {
    if (e.pointerType !== "mouse") return;
    clearTimeout(zamknij);
    if (!m.open) { m.open = true; otwarto = Date.now(); }
  });
  m.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "mouse") zamknij = setTimeout(function () { m.open = false; }, 300);
  });
  /* kliknięcie tuż po najechaniu nie może od razu zamknąć listy */
  m.querySelector("summary").addEventListener("click", function (e) {
    if (m.open && Date.now() - otwarto < 800) e.preventDefault();
  });
  document.addEventListener("click", function (e) {
    if (m.open && (!m.contains(e.target) || e.target.closest(".rozwin-lista a"))) m.open = false;
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary").focus(); }
  });
})();
