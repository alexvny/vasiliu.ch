/**
 * Hash router for the three area views (#run, #grow, #transform).
 *
 * Any element with [data-view] is a view; any element with [data-home] belongs to the overview.
 * The URL hash decides what is shown:
 *   - the id of a view, or of anything inside a view (e.g. #run-erp)  -> that view
 *   - #main (the skip link)                                            -> stays where it is
 *   - anything else (#contact, #explore, empty, malformed)             -> the overview
 * Links stay plain <a href="#…">, so the page works as one long document without JavaScript,
 * every view has a shareable address, and the browser's Back button works.
 * The CSS only hides anything once this module sets data-router="ready" on <html>.
 */
import { prefersReducedMotion } from "./motion.js";
import { hashId } from "./hash.js";

const root = document.documentElement;
const SKIP_TARGET = "main";
const baseTitle = document.title;

function markNavigation(view) {
  for (const link of document.querySelectorAll(".site-nav a")) {
    if (view && link.hash === `#${view.id}`) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

/** Moves keyboard and screen-reader focus without scrolling; makes the element focusable if needed. */
function focusQuietly(element) {
  if (!element) return;
  if (!element.matches("a[href], button, input, select, textarea, [tabindex]")) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
}

export function initRouter() {
  const views = [...document.querySelectorAll("[data-view]")];
  if (views.length === 0) return;

  let activeView = null;

  const resolve = () => {
    const id = hashId();
    if (id === SKIP_TARGET) return { target: activeView, view: activeView, skip: true };
    const target = id ? document.getElementById(id) : null;
    return { target, view: target ? target.closest("[data-view]") : null, skip: false };
  };

  const show = ({ target, view, skip }, isFirstLoad) => {
    root.dataset.mode = view ? "view" : "home";
    for (const candidate of views) candidate.classList.toggle("is-active", candidate === view);
    markNavigation(view);

    const heading = view?.querySelector("[data-view-heading]");
    document.title = heading ? `${heading.textContent.trim()} · ${baseTitle}` : baseTitle;

    if (skip) {
      focusQuietly(heading || document.getElementById(SKIP_TARGET));
    } else if (view && target === view) {
      // Entering a view: start at its top; focus its heading so screen readers announce it.
      window.scrollTo({ top: 0, behavior: "instant" });
      if (!isFirstLoad) focusQuietly(heading);
    } else if (target) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
      // The link that was used may now be hidden; keep focus near what the visitor asked for.
      if (!isFirstLoad) focusQuietly(target);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    activeView = view;
  };

  const navigate = (isFirstLoad = false) => {
    const route = resolve();
    const switchesView = route.view !== activeView;
    const animate = !isFirstLoad && switchesView && "startViewTransition" in document && !prefersReducedMotion();

    if (animate) document.startViewTransition(() => show(route, false));
    else show(route, isFirstLoad);
  };

  // The skip link moves focus without adding a history entry, so Back still returns to the previous view.
  document.querySelector(`.skip-link[href="#${SKIP_TARGET}"]`)?.addEventListener("click", (event) => {
    event.preventDefault();
    focusQuietly(activeView?.querySelector("[data-view-heading]") || document.getElementById(SKIP_TARGET));
  });

  window.addEventListener("hashchange", () => navigate());
  navigate(true);
  root.dataset.router = "ready";
}
