/*
 * Runs synchronously in <head>, before the first paint.
 * - Applies a theme the visitor chose earlier, so the page never flashes the wrong theme.
 * Kept tiny and dependency-free on purpose; everything else lives in ES modules (main.js).
 */
(function () {
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (error) {
    /* Storage blocked (private mode, strict settings): follow the system theme. */
  }
})();
