import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Absolute URL for a file in /public. @react-pdf/renderer fetches images itself,
 * so give it a fully-qualified URL in the browser.
 */
export function absoluteAsset(path) {
  if (typeof window === "undefined" || /^https?:|^data:/.test(path)) return path;
  return `${window.location.origin}${path}`;
}
