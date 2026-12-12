/**
 * Journey constellation: draws a dashed line through the stars inside [data-journey].
 * Decoration only (aria-hidden); the list reads the same without it.
 * Redraws whenever the container changes size: window resize, or a stage opening or closing.
 */
const SVG_NS = "http://www.w3.org/2000/svg";

function initJourney(container) {
  const stars = [...container.querySelectorAll(".star")];
  if (stars.length < 2) return;

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.classList.add("journey-line");
  svg.setAttribute("aria-hidden", "true");
  const line = document.createElementNS(SVG_NS, "polyline");
  svg.append(line);
  container.append(svg);

  const draw = () => {
    const origin = container.getBoundingClientRect();
    const points = stars.map((star) => {
      const box = star.getBoundingClientRect();
      const x = box.left - origin.left + box.width / 2;
      const y = box.top - origin.top + box.height / 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    svg.setAttribute("viewBox", `0 0 ${origin.width} ${origin.height}`);
    line.setAttribute("points", points.join(" "));
  };

  new ResizeObserver(draw).observe(container);
  draw();
}

export function initJourneys() {
  document.querySelectorAll("[data-journey]").forEach(initJourney);
}
