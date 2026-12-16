import "server-only";
import { API_BASE_URL } from "./axios";
import { API_ENDPOINTS } from "./endpoints";

// Server-side fetchers used by Server Components for SSR/ISR (SEO-relevant data).
// They never throw: on any failure they return `null`, and the client hook fetches instead.

const DEFAULT_REVALIDATE = 300; // seconds

async function getJson(path, { params, revalidate = DEFAULT_REVALIDATE } = {}) {
  if (!API_BASE_URL) return null;
  try {
    const url = new URL(path, API_BASE_URL);
    if (params) Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));
    const res = await fetch(url, {
      next: { revalidate },
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export function fetchActiveEvents() {
  return getJson(API_ENDPOINTS.EVENT.GET_ALL_EVENTS, { params: { activeOnly: true }, revalidate: 120 });
}

export function fetchGalleryPosts() {
  return getJson(API_ENDPOINTS.GALLERY.GET_ALL_POST);
}

export async function fetchEventById(id) {
  const events = await fetchActiveEvents();
  return events?.data?.find((e) => e._id === id || e.id === id) ?? null;
}
