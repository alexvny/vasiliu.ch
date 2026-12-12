/**
 * Entry point. Each feature is an independent module that enhances existing HTML;
 * if one fails or is missing, the content stays readable.
 */
import { initThemeToggle } from "./theme.js";
import { initSky } from "./sky.js";
import { initJourneys } from "./journey.js";

/** Runs one feature; a failure is logged and the rest of the page keeps working. */
function start(name, init) {
  try {
    init();
  } catch (error) {
    console.error(`[vasiliu.ch] ${name} failed to start`, error);
  }
}

start("theme", () => initThemeToggle(document.querySelector("[data-theme-toggle]")));
start("journey", initJourneys);
start("sky", () => document.querySelectorAll("[data-sky]").forEach(initSky));
