import fs from "node:fs";
import path from "node:path";
import { headers } from "next/headers";
import networkJson from "@/data/network.json";
import type {
  NicheGuidesFile,
  NicheMeta,
  NicheProductsFile,
  TenantContextValue,
} from "@/components/NicheContext";

const HOST_TO_SLUG: Record<string, string> = {
  "closet.kinfinds.com": "closet-organization",
  "bath.kinfinds.com": "bathroom-organization",
  "bedroom.kinfinds.com": "cozy-bedroom",
  "coffee.kinfinds.com": "coffee-tea-station",
  "dogs.kinfinds.com": "dog-care",
  "apartment.kinfinds.com": "small-apartment",
  "laundry.kinfinds.com": "laundry-cleaning",
  "camping.kinfinds.com": "outdoor-camping",
  "mealprep.kinfinds.com": "meal-prep-lunchbox",
};

const DEFAULT_SLUG = "closet-organization";

export function resolveSlugFromHost(rawHost: string | null | undefined): string {
  const host = (rawHost || "").toLowerCase().split(":")[0].trim();
  if (HOST_TO_SLUG[host]) return HOST_TO_SLUG[host];

  // Match subdomain prefix against network.niches URLs
  for (const n of networkJson.niches) {
    try {
      const u = new URL(n.url);
      if (u.hostname.toLowerCase() === host && HOST_TO_SLUG[u.hostname.toLowerCase()]) {
        return n.slug;
      }
    } catch {
      // ignore invalid URL
    }
  }

  return DEFAULT_SLUG;
}

export async function getTenantContext(): Promise<TenantContextValue> {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host") || "";
  const slug = resolveSlugFromHost(host);

  const dataDir = path.join(process.cwd(), "src", "data", "niches", slug);
  const productsPath = path.join(dataDir, "products.json");
  const guidesPath = path.join(dataDir, "guides.json");

  const siteData = JSON.parse(fs.readFileSync(productsPath, "utf8")) as NicheProductsFile;
  const guidesData = fs.existsSync(guidesPath)
    ? (JSON.parse(fs.readFileSync(guidesPath, "utf8")) as NicheGuidesFile)
    : { guides: [] };

  const current: NicheMeta =
    networkJson.niches.find((n) => n.slug === slug) || networkJson.niches[0];

  return {
    slug,
    current,
    siteData,
    guidesData,
    network: networkJson,
  };
}
