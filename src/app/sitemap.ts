import type { MetadataRoute } from "next";

const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lookey.hu").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  // Most important first: the pages people come for, then signing in, then the rest.
  const pages: [string, number][] = [["/", 1], ["/nearby", 0.9], ["/login", 0.8], ["/how-it-works", 0.7], ["/leaders", 0.6], ["/map", 0.5], ["/feedback", 0.4], ["/changelog", 0.3], ["/terms", 0.3], ["/privacy", 0.3], ["/imprint", 0.2], ["/delete-account", 0.2]];
  return pages.map(([path, priority]) => ({ url: `${site}${path}`, changeFrequency: "weekly", priority }));
}
