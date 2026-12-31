import { PROJECTS } from "@/data/home-projects";
import { SITE_ORIGIN } from "@/lib/site-url";
import type { MetadataRoute } from "next";
import { ALL_SERVICE_SLUGS, ARTICLES } from "@/data/marketing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_ORIGIN;

  const staticRoutes = [
    "",
    "/services",
    "/technologies",
    "/case-studies",
    "/industries",
    "/about",
    "/insights",
    "/contact",
  ].map((route) => ({
    url: new URL(route || "/", baseUrl).toString(),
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

  const projectRoutes = PROJECTS.map(({ slug }) => ({
    url: `${baseUrl}/case-studies/${slug}`,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes, ...projectRoutes];
}
