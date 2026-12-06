"use client";

import { createContext, useContext } from "react";
import type networkJson from "@/data/network.json";

export type NetworkData = typeof networkJson;
export type NicheMeta = NetworkData["niches"][number];

export type NicheProduct = {
  asin: string;
  slug?: string;
  title: string;
  brand?: string;
  category?: string;
  badge?: string;
  image: string;
  features: string[];
  affiliateUrl: string;
  aiImages?: string[];
  bestFor?: string;
  reviewSummary?: string;
  primeEligible?: boolean;
  aiImageAlt?: string;
  problemVsSolution?: {
    typicalLabel: string;
    typicalPainPoints: string[];
    pickLabel: string;
    whyThisWorks: string[];
  };
  useCaseTabs?: Array<{
    tabLabel: string;
    eyebrow: string;
    title: string;
    description: string;
  }>;
  faq?: Array<{ q: string; a: string }>;
};

export type NicheEbook = {
  title: string;
  subtitle?: string;
  priceLabel?: string;
  gumroadUrl: string;
  chapters?: string[];
} | null;

export type NicheProductsFile = {
  brandName: string;
  tagline: string;
  niche: string;
  partnerTag: string;
  pinterestUrl?: string;
  pinterestHandle?: string;
  ebook?: NicheEbook;
  products: NicheProduct[];
};

export type NicheGuide = {
  slug: string;
  title: string;
  shortTitle?: string;
  category: string;
  readTime: string;
  updatedAt: string;
  author: string;
  factCheckedBy?: string;
  heroImage: string;
  heroAlt?: string;
  excerpt: string;
  tldr?: string;
  sections: Array<{ heading: string; body: string; tip?: string }>;
  recommendedAsins: string[];
  buyingGuide?: {
    heading: string;
    points: Array<{ title: string; body: string }>;
  };
  faqs?: Array<{ q: string; a: string }>;
};

export type NicheGuidesFile = {
  guides: NicheGuide[];
};

export type TenantContextValue = {
  slug: string;
  current: NicheMeta;
  siteData: NicheProductsFile;
  guidesData: NicheGuidesFile;
  network: NetworkData;
};

const NicheContext = createContext<TenantContextValue | null>(null);

export function NicheProvider({
  value,
  children,
}: {
  value: TenantContextValue;
  children: React.ReactNode;
}) {
  return <NicheContext.Provider value={value}>{children}</NicheContext.Provider>;
}

export function useNiche(): TenantContextValue {
  const ctx = useContext(NicheContext);
  if (!ctx) {
    throw new Error("useNiche must be used inside <NicheProvider>");
  }
  return ctx;
}
