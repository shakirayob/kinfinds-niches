import type { MetadataRoute } from "next";
import { getTenantContext } from "@/lib/tenant";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { current } = await getTenantContext();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${current.url}/sitemap.xml`,
  };
}
