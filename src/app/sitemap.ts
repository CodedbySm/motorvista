import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { ALL_VEHICLES } from "@/data/vehicles";
import { BUYING_GUIDES } from "@/data/guides";
import { AUTO_TECH_TOPICS } from "@/data/technology";
import { MAINTENANCE_TOPICS } from "@/data/maintenance";
import { UPDATE_ARTICLES } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const lastModified = "2026-12-19";

  const staticRoutes = [
    "",
    "/compare",
    "/finder",
    "/price-explorer",
    "/buying-guides",
    "/auto-technology",
    "/maintenance",
    "/updates",
    "/search",
    "/about",
    "/contact",
    "/privacy-policy",
    "/cookie-policy",
    "/terms",
    "/disclaimer",
    "/editorial-policy",
    "/corrections-policy",
    "/advertising-disclosure",
    "/affiliate-disclosure",
    "/accessibility-statement",
    "/copyright",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const categorySlugs = [
    "cars",
    "bikes",
    "scooters",
    "electric-cars",
    "electric-bikes",
    "electric-vehicles",
    "hybrid-vehicles",
    "accessories",
  ];
  const categoryRoutes = categorySlugs.map((slug) => ({
    url: `${base}/category/${slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const vehicleRoutes = ALL_VEHICLES.map((v) => ({
    url: `${base}/vehicles/${v.slug}`,
    lastModified: v.lastVerifiedDate,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const guideRoutes = BUYING_GUIDES.map((g) => ({
    url: `${base}/buying-guides/${g.slug}`,
    lastModified: g.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const techRoutes = AUTO_TECH_TOPICS.map((t) => ({
    url: `${base}/auto-technology/${t.slug}`,
    lastModified: t.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const maintenanceRoutes = MAINTENANCE_TOPICS.map((m) => ({
    url: `${base}/maintenance/${m.slug}`,
    lastModified: m.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const updateRoutes = UPDATE_ARTICLES.map((u) => ({
    url: `${base}/updates/${u.slug}`,
    lastModified: u.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...vehicleRoutes,
    ...guideRoutes,
    ...techRoutes,
    ...maintenanceRoutes,
    ...updateRoutes,
  ];
}
