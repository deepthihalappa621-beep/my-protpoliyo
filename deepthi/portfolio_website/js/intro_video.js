
document.addEventListener("DOMContentLoaded", function () {
  var p = document.getElementById("episodePlayer");
  if (!p) return;
  function openP() { p.classList.remove("d-none"); document.body.style.overflow = "hidden"; }
  function closeP() { p.classList.add("d-none"); document.body.style.overflow = ""; }
  document.querySelectorAll("[data-play-ep]").forEach(function (b) { b.addEventListener("click", openP); });
  var x = document.getElementById("epClose");
  if (x) x.addEventListener("click", closeP);
  window.addEventListener("keydown", function (e) {
    if (!p.classList.contains("d-none") && e.key === "Escape") closeP();
  });
});
