/** The element id named by the URL hash ("" if none or malformed, e.g. "#%E0"). */
export function hashId(hash = window.location.hash) {
  try {
    return decodeURIComponent(hash.replace(/^#/, ""));
  } catch (error) {
    return "";
  }
}
