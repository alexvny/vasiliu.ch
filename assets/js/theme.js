/**
 * Light / dark theme switch.
 * Without a saved choice the site follows the system setting (CSS `color-scheme: light dark`).
 * A click saves the choice in localStorage under "theme" (no cookie) and sets data-theme on <html>.
 * Other modules can listen for the "themechange" event on document.
 */
const STORAGE_KEY = "theme";
const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

/** The theme currently shown: the saved choice, otherwise the system setting. */
export function currentTheme() {
  return root.dataset.theme || (systemDark.matches ? "dark" : "light");
}

function announce() {
  document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: currentTheme() } }));
}

function save(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (error) {
    /* Storage blocked: the choice lasts for this page view only. */
  }
}

export function initThemeToggle(button) {
  if (!button) return;

  const sync = () => {
    const theme = currentTheme();
    const next = theme === "dark" ? "light" : "dark";
    button.dataset.current = theme;
    button.setAttribute("aria-label", `Switch to ${next} theme`);
    button.title = `Switch to ${next} theme`;
  };

  button.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    save(next);
    sync();
    announce();
  });

  // Follow system changes only while the visitor has not chosen a theme.
  systemDark.addEventListener("change", () => {
    if (root.dataset.theme) return;
    sync();
    announce();
  });

  sync();
  button.hidden = false;
}
