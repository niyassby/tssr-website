import { SITE_URL } from "@/lib/constants/site";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/event-verification/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
