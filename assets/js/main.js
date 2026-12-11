/**
 * Entry point. Each feature is an independent module that enhances existing HTML;
 * if one fails or is missing, the content stays readable.
 */
import { initThemeToggle } from "./theme.js";
import { initRouter } from "./router.js";
import { initSky } from "./sky.js";
import { initDomainMaps } from "./domain-map.js";
import { initCompares } from "./compare.js";

/** Runs one feature; a failure is logged and the rest of the page keeps working. */
function start(name, init) {
  try {
    init();
  } catch (error) {
    console.error(`[vasiliu.ch] ${name} failed to start`, error);
  }
}

start("theme", () => initThemeToggle(document.querySelector("[data-theme-toggle]")));
start("domain map", initDomainMaps);
start("before/after", initCompares);
start("router", initRouter);
start("sky", () => initSky(document.querySelector("[data-sky]")));
