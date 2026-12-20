import type { MetadataRoute } from "next";

const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lookey.hu").replace(/\/+$/, "");

/** Search engines may read the front page, the map and the legal pages; personal screens and the admin stay out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: ["/"], disallow: ["/admin", "/settings", "/profile", "/backup", "/welcome"] }],
    sitemap: `${site}/sitemap.xml`,
  };
}
