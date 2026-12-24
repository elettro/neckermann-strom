/* Burger menu for the shared header. Below 1280px the links open as a panel under the bar. */
(function () {
  var button = document.querySelector(".nav-toggle"), links = document.getElementById("nav-links");
  if (!button || !links) return;
  function set(open) {
    button.setAttribute("aria-expanded", open);
    links.classList.toggle("open", open);
  }
  button.addEventListener("click", function () { set(button.getAttribute("aria-expanded") !== "true"); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".site-header")) set(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("open")) { set(false); button.focus(); }
  });
})();
