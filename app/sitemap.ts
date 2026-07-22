import { MetadataRoute } from "next";
import festivalsData from "@/data/festivals.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://panchang-amber.vercel.app";

  const coreRoutes = [
    "",
    "/calendar",
    "/festivals",
    "/ai",
    "/knowledge",
    "/about",
    "/privacy",
    "/terms",
    "/settings"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const festivalRoutes = festivalsData.map((fest) => ({
    url: `${baseUrl}/festivals/${fest.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...coreRoutes, ...festivalRoutes];
}
