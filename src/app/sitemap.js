import { SITE_URL } from "@/lib/constants/site";
import { fetchActiveEvents } from "@/lib/api/server";

export const revalidate = 3600;

const staticRoutes = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/tscc", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/course", priority: 0.9, changeFrequency: "monthly" },
  { path: "/franchise", priority: 0.9, changeFrequency: "monthly" },
  { path: "/state-franchise", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faqs", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/accreditation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/downloads", priority: 0.7, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.6, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/events", priority: 0.7, changeFrequency: "daily" },
  { path: "/hall-ticket", priority: 0.7, changeFrequency: "monthly" },
  { path: "/check-result", priority: 0.8, changeFrequency: "monthly" },
  { path: "/certificate-verification", priority: 0.8, changeFrequency: "monthly" },
  { path: "/atc-verification", priority: 0.7, changeFrequency: "monthly" },
  { path: "/atc-req", priority: 0.7, changeFrequency: "monthly" },
];

export default async function sitemap() {
  const now = new Date();
  const events = (await fetchActiveEvents())?.data ?? [];
  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r.path === "/" ? "" : r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...events.map((e) => ({
      url: `${SITE_URL}/events/${e._id}`,
      lastModified: e.updatedAt ? new Date(e.updatedAt) : now,
      changeFrequency: "daily",
      priority: 0.6,
    })),
  ];
}
