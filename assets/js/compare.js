/**
 * Before / after switch (Grow view).
 * Markup: [data-compare] with a hidden control group [data-compare-controls] of buttons
 * [data-compare-show="before|after"]. Without JavaScript both panels show side by side.
 */
function initCompare(container) {
  const controls = container.querySelector("[data-compare-controls]");
  const buttons = [...container.querySelectorAll("[data-compare-show]")];
  if (!controls || buttons.length === 0) return;

  const show = (state) => {
    container.dataset.state = state;
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.compareShow === state));
    }
  };

  for (const button of buttons) {
    button.addEventListener("click", () => show(button.dataset.compareShow));
  }

  show(buttons[0].dataset.compareShow);
  controls.hidden = false;
  container.classList.add("is-interactive");
}

export function initCompares() {
  document.querySelectorAll("[data-compare]").forEach(initCompare);
}
