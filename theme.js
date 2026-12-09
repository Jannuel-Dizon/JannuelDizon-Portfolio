// Runs in <head> before first paint: marks JS as available and applies a saved theme choice.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (e) {
    /* storage blocked: fall back to the system setting */
  }
})();
