/** Shared check for the visitor's "reduce motion" setting. */
const query = window.matchMedia("(prefers-reduced-motion: reduce)");

export const prefersReducedMotion = () => query.matches;

/** Calls `callback` whenever the setting changes. */
export const onMotionPreferenceChange = (callback) => query.addEventListener("change", callback);
