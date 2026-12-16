import type { MetadataRoute } from "next";
import { ALL_SERVICE_SLUGS, ARTICLES } from "@/data/marketing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://techvelia.com";

  const staticRoutes = [
    "",
    "/services",
    "/case-studies",
    "/industries",
    "/about",
    "/insights",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const serviceRoutes = ALL_SERVICE_SLUGS.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const articleRoutes = ARTICLES.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
