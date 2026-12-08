import { headers } from "next/headers";
import networkJson from "@/data/network.json";
import type {
  NicheGuidesFile,
  NicheMeta,
  NicheProductsFile,
  TenantContextValue,
} from "@/components/NicheContext";

import closetProducts from "@/data/niches/closet-organization/products.json";
import closetGuides from "@/data/niches/closet-organization/guides.json";
import bathProducts from "@/data/niches/bathroom-organization/products.json";
import bathGuides from "@/data/niches/bathroom-organization/guides.json";
import bedroomProducts from "@/data/niches/cozy-bedroom/products.json";
import bedroomGuides from "@/data/niches/cozy-bedroom/guides.json";
import coffeeProducts from "@/data/niches/coffee-tea-station/products.json";
import coffeeGuides from "@/data/niches/coffee-tea-station/guides.json";
import dogProducts from "@/data/niches/dog-care/products.json";
import dogGuides from "@/data/niches/dog-care/guides.json";
import apartmentProducts from "@/data/niches/small-apartment/products.json";
import apartmentGuides from "@/data/niches/small-apartment/guides.json";
import laundryProducts from "@/data/niches/laundry-cleaning/products.json";
import laundryGuides from "@/data/niches/laundry-cleaning/guides.json";
import campingProducts from "@/data/niches/outdoor-camping/products.json";
import campingGuides from "@/data/niches/outdoor-camping/guides.json";
import mealprepProducts from "@/data/niches/meal-prep-lunchbox/products.json";
import mealprepGuides from "@/data/niches/meal-prep-lunchbox/guides.json";

const NICHE_DATA: Record<
  string,
  { products: NicheProductsFile; guides: NicheGuidesFile }
> = {
  "closet-organization": {
    products: closetProducts as unknown as NicheProductsFile,
    guides: closetGuides as unknown as NicheGuidesFile,
  },
  "bathroom-organization": {
    products: bathProducts as unknown as NicheProductsFile,
    guides: bathGuides as unknown as NicheGuidesFile,
  },
  "cozy-bedroom": {
    products: bedroomProducts as unknown as NicheProductsFile,
    guides: bedroomGuides as unknown as NicheGuidesFile,
  },
  "coffee-tea-station": {
    products: coffeeProducts as unknown as NicheProductsFile,
    guides: coffeeGuides as unknown as NicheGuidesFile,
  },
  "dog-care": {
    products: dogProducts as unknown as NicheProductsFile,
    guides: dogGuides as unknown as NicheGuidesFile,
  },
  "small-apartment": {
    products: apartmentProducts as unknown as NicheProductsFile,
    guides: apartmentGuides as unknown as NicheGuidesFile,
  },
  "laundry-cleaning": {
    products: laundryProducts as unknown as NicheProductsFile,
    guides: laundryGuides as unknown as NicheGuidesFile,
  },
  "outdoor-camping": {
    products: campingProducts as unknown as NicheProductsFile,
    guides: campingGuides as unknown as NicheGuidesFile,
  },
  "meal-prep-lunchbox": {
    products: mealprepProducts as unknown as NicheProductsFile,
    guides: mealprepGuides as unknown as NicheGuidesFile,
  },
};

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

  const entry = NICHE_DATA[slug] || NICHE_DATA[DEFAULT_SLUG];
  const siteData = entry.products;
  const guidesData = entry.guides;

  const current: NicheMeta =
    networkJson.niches.find((n) => n.slug === slug) || networkJson.niches[0];

  return {
    slug,
    current,
    siteData,
    guidesData,
    network: {
      hubName: networkJson.hubName,
      hubUrl: networkJson.hubUrl,
      shopName: networkJson.shopName,
      shopUrl: networkJson.shopUrl,
      niches: networkJson.niches,
    },
  };
}
