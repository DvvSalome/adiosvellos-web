import type { MetadataRoute } from "next";
import { SITE_URL, SEDES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const home = { url: SITE_URL, lastModified, changeFrequency: "monthly" as const, priority: 1 };
  const sobre = { url: `${SITE_URL}/sobre-nosotros`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 };
  const ciudades = SEDES.map((s) => ({
    url: `${SITE_URL}/depilacion-laser/${s.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  return [home, sobre, ...ciudades];
}
