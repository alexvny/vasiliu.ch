/**
 * Starfield canvases (hero and Journey).
 * - Star colour comes from the canvas's CSS `color` (--star), so it follows the theme.
 * - Twinkles only when motion is allowed, the hero is on screen and the tab is visible.
 * - Star positions come from a seeded generator, so the sky looks the same on every visit.
 * Options on the canvas: data-sky-density (0–1, default 1) and data-sky-height
 * (share of the height that gets stars, default 0.82 to keep the horizon clear).
 */
import { currentTheme } from "./theme.js";
import { prefersReducedMotion, onMotionPreferenceChange } from "./motion.js";

const SEED = 20261211;
const PIXELS_PER_STAR = 2600;
const MAX_STARS = 420;
const LIGHT_THEME_DENSITY = 0.35; // dawn: fewer, fainter stars
const DEFAULT_STAR_HEIGHT = 0.82;

/** Small deterministic pseudo-random generator (mulberry32). */
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function initSky(canvas) {
  const context = canvas?.getContext("2d");
  if (!context) return;

  let stars = [];
  let width = 0;
  let height = 0;
  let onScreen = true;
  let frameId = 0;
  let starColour = "#fff";

  const build = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    starColour = getComputedStyle(canvas).color;
    const random = seededRandom(SEED);
    const density = (currentTheme() === "light" ? LIGHT_THEME_DENSITY : 1) * (Number(canvas.dataset.skyDensity) || 1);
    const starHeight = Number(canvas.dataset.skyHeight) || DEFAULT_STAR_HEIGHT;
    const count = Math.round(Math.min(MAX_STARS, (width * height) / PIXELS_PER_STAR) * density);
    stars = Array.from({ length: count }, () => ({
      x: random() * width,
      y: random() * height * starHeight,
      radius: random() * 1.1 + 0.3,
      brightness: random() * 0.6 + 0.35,
      speed: random() * 0.0016 + 0.0004,
      phase: random() * Math.PI * 2,
    }));
  };

  const draw = (time = 0) => {
    const twinkle = !prefersReducedMotion();
    context.clearRect(0, 0, width, height);
    context.fillStyle = starColour;
    for (const star of stars) {
      const flicker = twinkle ? 0.7 + 0.3 * Math.sin(time * star.speed + star.phase) : 1;
      context.globalAlpha = star.brightness * flicker;
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  };

  const shouldAnimate = () => onScreen && !document.hidden && !prefersReducedMotion();

  const loop = (time) => {
    draw(time);
    frameId = shouldAnimate() ? requestAnimationFrame(loop) : 0;
  };

  const refresh = () => {
    if (shouldAnimate()) {
      if (!frameId) frameId = requestAnimationFrame(loop);
    } else {
      draw();
    }
  };

  const rebuild = () => {
    build();
    draw();
    refresh();
  };

  new ResizeObserver(rebuild).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  document.addEventListener("visibilitychange", refresh);
  document.addEventListener("themechange", rebuild);
  onMotionPreferenceChange(refresh);
  watchPixelRatio(rebuild);
}

/** Calls `callback` when the window moves to a screen with a different pixel density. */
function watchPixelRatio(callback) {
  const query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
  query.addEventListener("change", () => {
    callback();
    watchPixelRatio(callback);
  }, { once: true });
}
