import type { MetadataRoute } from "next";
import { getTenantContext } from "@/lib/tenant";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { current, siteData, guidesData } = await getTenantContext();
  const baseUrl = current.url;
  const now = new Date();

  const productUrls: MetadataRoute.Sitemap = siteData.products.map((p) => ({
    url: `${baseUrl}/products/${p.slug || p.asin}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const guideUrls: MetadataRoute.Sitemap = guidesData.guides.map((g) => ({
    url: `${baseUrl}/guides/${g.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...guideUrls,
    ...productUrls,
  ];
}
