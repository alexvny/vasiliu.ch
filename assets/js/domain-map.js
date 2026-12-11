/**
 * Explorable domain map (Run view).
 * Markup: [data-domain-map] containing links [data-node] whose href points at a detail <article>.
 * Without JavaScript the links jump to the details, which are all visible.
 * With JavaScript one detail is shown at a time and the selected node is marked aria-current.
 */
import { hashId } from "./hash.js";

function initMap(map) {
  const nodes = [...map.querySelectorAll("[data-node]")];
  const details = nodes.map((node) => document.getElementById(hashId(node.hash))).filter(Boolean);
  if (details.length === 0) return;

  const has = (id) => details.some((detail) => detail.id === id);

  const select = (id) => {
    for (const node of nodes) node.setAttribute("aria-current", String(hashId(node.hash) === id));
    for (const detail of details) detail.classList.toggle("is-selected", detail.id === id);
  };

  for (const node of nodes) {
    node.addEventListener("click", (event) => {
      event.preventDefault();
      const id = hashId(node.hash);
      select(id);
      // Keep the address shareable without triggering a scroll or a view change.
      history.replaceState(null, "", `#${id}`);
    });
  }

  window.addEventListener("hashchange", () => {
    const id = hashId();
    if (has(id)) select(id);
  });

  const initial = hashId();
  select(has(initial) ? initial : details[0].id);
  map.classList.add("is-interactive");
}

export function initDomainMaps() {
  document.querySelectorAll("[data-domain-map]").forEach(initMap);
}
