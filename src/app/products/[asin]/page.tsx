import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Quote,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { getTenantContext } from "@/lib/tenant";
import type { NicheProduct } from "@/components/NicheContext";
import {
  FaqAccordion,
  UseCaseSwitcher,
} from "@/components/ProductInteractiveSections";
import { ProductPhotoShowcase } from "@/components/ProductPhotoShowcase";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

type ProductRecord = NicheProduct & {
  heroBullets?: string[];
  pros?: string[];
  cons?: string[];
  dimensions?: string;
  rating?: number;
  reviewCount?: number;
  boughtPastMonth?: string;
  buyerHighlights?: Array<{
    quote: string;
    tag: string;
    stars: number;
  }>;
  faqs?: Array<{ q: string; a: string }>;
};

function findProduct(products: NicheProduct[], slugOrAsin: string): ProductRecord | undefined {
  const key = slugOrAsin.toLowerCase();
  return (products as ProductRecord[]).find(
    (p) =>
      (p.slug && p.slug.toLowerCase() === key) ||
      p.asin.toLowerCase() === key
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ asin: string }>;
}): Promise<Metadata> {
  const { asin } = await params;
  const { current, siteData } = await getTenantContext();
  const product = findProduct(siteData.products, asin);
  if (!product) return { title: siteData.brandName };

  const baseUrl = current.url;
  const desc = product.reviewSummary || product.features[0] || siteData.tagline;
  const canonicalSlug = product.slug || product.asin;
  const ogImg = product.aiImages?.[0]
    ? `${baseUrl}${product.aiImages[0]}`
    : product.image;

  return {
    title: `${product.title} — Research-Based Product Guide | ${siteData.brandName}`,
    description: desc.slice(0, 155),
    alternates: {
      canonical: `${baseUrl}/products/${canonicalSlug}`,
    },
    openGraph: {
      type: "article",
      siteName: siteData.brandName,
      url: `${baseUrl}/products/${canonicalSlug}`,
      title: product.title,
      description: desc.slice(0, 155),
      authors: [siteData.brandName],
      images: ogImg
        ? [{ url: ogImg, alt: product.aiImageAlt || product.title }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: desc.slice(0, 155),
      images: ogImg ? [ogImg] : [],
    },
  };
}

export default async function ProductSeoPage({
  params,
}: {
  params: Promise<{ asin: string }>;
}) {
  const { asin } = await params;
  const { current, siteData } = await getTenantContext();
  const product = findProduct(siteData.products, asin);
  if (!product) notFound();

  const { accent, softBg, softBorder, softText, pageBg } = current.theme;

  const related = (siteData.products as ProductRecord[])
    .filter((p) => p.asin !== product.asin)
    .slice(0, 3);

  const hasAiHero = Boolean(product.aiImages && product.aiImages.length > 0);
  const shortTitle = product.title.split(/[|,(]/)[0].trim();

  const productJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: hasAiHero
      ? `${current.url}${product.aiImages![0]}`
      : product.image,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    category: product.category,
    description: product.reviewSummary || product.features.join(" "),
    sku: product.asin,
    ...(product.rating && product.reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
            bestRating: 5,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${current.url}/` },
      ...(product.category
        ? [{ "@type": "ListItem", position: 2, name: product.category, item: `${current.url}/` }]
        : []),
      {
        "@type": "ListItem",
        position: product.category ? 3 : 2,
        name: shortTitle,
        item: `${current.url}/products/${product.slug || product.asin}`,
      },
    ],
  };

  const faqJsonLd =
    product.faqs && product.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: product.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen text-stone-900 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <SiteHeader active="product" productAffiliateUrl={product.affiliateUrl} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 sm:py-11 space-y-10 sm:space-y-12">
        {/* Benefit-Led Product Hero */}
        <article className="bg-white border border-stone-200/90 rounded-3xl shadow-2xs overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-5 sm:p-9 lg:p-11 flex flex-col justify-between space-y-6 order-last lg:order-first">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
                <span
                  style={{ backgroundColor: softBg, color: softText }}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full"
                >
                  {current.emoji} {product.badge || "Curated Pick"}
                </span>
                <span className="inline-flex items-center gap-1 bg-stone-100 text-stone-800 px-3 py-1 rounded-full">
                  Research-Based Product Guide
                </span>
                {product.primeEligible && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full">
                    ✓ Prime Eligible
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                <p style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider">
                  {product.brand || "Featured"} · {product.category || siteData.niche}
                </p>
                <h1 className="font-editorial font-bold text-2xl sm:text-3xl md:text-4xl text-stone-900 tracking-tight leading-[1.12]">
                  {shortTitle}
                </h1>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {product.reviewSummary || product.features[0]}
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {(product.heroBullets || product.features.slice(0, 3)).map((feat, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-stone-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color: accent }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                style={{ backgroundColor: accent }}
                className="w-full inline-flex items-center justify-center gap-2 text-white font-extrabold py-4 px-6 rounded-2xl text-sm sm:text-base shadow-sm hover:opacity-90 transition"
              >
                Check Today&apos;s Price on Amazon
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-[11px] text-stone-500 text-center">
                #ad · As an Amazon Associate I earn from qualifying purchases.
              </p>
            </div>
          </div>

          {/* Right Column (First on Mobile): Interactive Studio White BG vs Real Room Switcher */}
          <div
            style={{ backgroundColor: `${softBg}55`, borderColor: softBorder }}
            className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-l order-first lg:order-last"
          >
            <ProductPhotoShowcase
              whiteImage={product.image}
              roomImage={product.aiImages?.[0]}
              title={shortTitle}
              roomAlt={product.aiImageAlt}
              badge={product.badge}
            />
          </div>
        </article>

        {/* Problem vs Solution Comparison Card */}
        {product.problemVsSolution && (
          <section className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-9 shadow-2xs space-y-5">
            <div className="space-y-1">
              <h2 className="font-editorial font-bold text-2xl text-stone-900 tracking-tight">
                Why Typical Options Disappoint (And Why This Works)
              </h2>
              <p className="text-sm text-stone-600">
                Common frustrations vs. what sets {shortTitle} apart.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3">
                <h3 className="font-extrabold text-stone-600 text-xs uppercase tracking-wider">
                  {product.problemVsSolution.typicalLabel}
                </h3>
                <ul className="space-y-2.5">
                  {product.problemVsSolution.typicalPainPoints.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-stone-600 leading-relaxed"
                    >
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{ backgroundColor: softBg, borderColor: softBorder }}
                className="border rounded-2xl p-5 sm:p-6 space-y-3"
              >
                <h3 style={{ color: softText }} className="font-extrabold text-xs uppercase tracking-wider">
                  {product.problemVsSolution.pickLabel}
                </h3>
                <ul className="space-y-2.5">
                  {product.problemVsSolution.whyThisWorks.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-stone-900 font-medium leading-relaxed"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {product.useCaseTabs && product.useCaseTabs.length > 0 && (
          <UseCaseSwitcher
            tabs={product.useCaseTabs}
            affiliateUrl={product.affiliateUrl}
          />
        )}

                {/* 7-Part Research-Based Product Breakdown */}
        <section className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-9 shadow-2xs space-y-6">
          <div className="space-y-1">
            <span style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider">
              Research-Based Product Guide
            </span>
            <h2 className="font-editorial font-bold text-2xl text-stone-900 tracking-tight">
              Product Specifications &amp; Buyer Decision Breakdown
            </h2>
            <p className="text-sm text-stone-600">
              Compiled from manufacturer specifications and product design details to help you evaluate fit before visiting Amazon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 bg-stone-50 border border-stone-200 rounded-2xl p-5 space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                Product Overview
              </h3>
              <p className="text-sm text-stone-800 leading-relaxed">
                {product.reviewSummary || product.features[0]}
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-1.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                  Dimensions &amp; Size
                </h3>
                <p className="text-sm font-semibold text-stone-900 leading-snug">
                  {product.dimensions || "Refer to the Amazon listing for exact unit dimensions."}
                </p>
              </div>
              <div
                style={{ backgroundColor: softBg, borderColor: softBorder }}
                className="border rounded-2xl p-4 space-y-1.5"
              >
                <h3 style={{ color: softText }} className="text-xs font-extrabold uppercase tracking-wider">
                  Best For
                </h3>
                <p className="text-sm font-semibold text-stone-900 leading-snug">
                  {product.bestFor || `Everyday ${product.category || siteData.niche} setups`}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-stone-50/70 border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
              Key Features (Manufacturer Specs)
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-stone-700 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                Pros
              </h3>
              <ul className="space-y-2">
                {(product.pros || product.features.slice(0, 3)).map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-stone-800 leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-rose-50/50 border border-rose-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-800">
                Cons &amp; Considerations
              </h3>
              <ul className="space-y-2">
                {(product.cons || [
                  "Verify exact dimensions against your available home space before ordering.",
                ]).map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-stone-800 leading-relaxed">
                    <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {product.faqs && product.faqs.length > 0 && (
          <FaqAccordion faqs={product.faqs} />
        )}

        {/* Warm Editorial Bottom CTA */}
        <section
          style={{ backgroundColor: softBg, borderColor: softBorder }}
          className="border-2 rounded-3xl p-7 sm:p-11 text-center space-y-4"
        >
          <p style={{ color: softText }} className="text-xs font-extrabold uppercase tracking-widest">
            {current.emoji} {product.badge || "RESEARCH-BASED GUIDE"} · AMAZON PRODUCT PAGE
          </p>
          <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-stone-900 max-w-xl mx-auto">
            Ready to compare {shortTitle}?
          </h2>
          <p className="text-sm sm:text-base text-stone-600 max-w-lg mx-auto">
            Check current pricing, availability, and size/color options directly on Amazon.
          </p>
          <div className="pt-1">
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              style={{ backgroundColor: accent }}
              className="inline-flex items-center justify-center gap-2 text-white font-extrabold py-4 px-7 rounded-2xl text-sm sm:text-base shadow-sm hover:opacity-90 transition"
            >
              Check Today&apos;s Price on Amazon
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[11px] text-stone-500">
            <ShieldCheck className="w-3.5 h-3.5 inline mr-1 -mt-0.5" style={{ color: accent }} />
            #ad · As an Amazon Associate I earn from qualifying purchases.
          </p>
        </section>

        {/* Related Picks (Clean White Background Packshots) */}
        <section className="space-y-4 pt-2">
          <h2 className="font-editorial font-bold text-xl text-stone-900">
            More Curated {current.shortName} Picks
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.asin}
                href={`/products/${item.slug || item.asin}`}
                className="bg-white border border-stone-200 rounded-2xl p-3.5 hover:shadow-md transition flex items-center gap-3.5"
              >
                <div className="w-18 h-18 rounded-xl bg-white border border-stone-100 p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  {item.badge && (
                    <span style={{ color: accent }} className="block text-[11px] font-extrabold">
                      {item.badge}
                    </span>
                  )}
                  <div className="font-bold text-sm text-stone-900 line-clamp-2 leading-snug">
                    {item.title.split(/[|,(]/)[0].trim()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter extraBottomPad />

      {/* Mobile-Only Sticky Bottom Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-stone-900 truncate">
            {shortTitle}
          </p>
          <p className="text-[10px] text-stone-500 font-semibold truncate">
            Live price &amp; Prime stock · #ad
          </p>
        </div>
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          style={{ backgroundColor: accent }}
          className="shrink-0 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl inline-flex items-center gap-1"
        >
          Amazon
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
