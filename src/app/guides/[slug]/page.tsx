import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  ListChecks,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import { getTenantContext } from "@/lib/tenant";
import type { NicheGuide, NicheProduct } from "@/components/NicheContext";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

type ListiclePick = {
  asin: string;
  pickBadge: string;
  subtitle: string;
  reviewBody: string;
  pros: string[];
  cons: string[];
};

type GuideRecord = NicheGuide & {
  listiclePicks?: ListiclePick[];
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { current, siteData, guidesData } = await getTenantContext();
  const guide = guidesData.guides.find((g) => g.slug === slug);
  if (!guide) return {};
  const baseUrl = current.url;
  const ogImg = guide.heroImage.startsWith("http") ? guide.heroImage : `${baseUrl}${guide.heroImage}`;
  return {
    title: `${guide.title} — ${siteData.brandName}`,
    description: guide.excerpt,
    alternates: {
      canonical: `${baseUrl}/guides/${guide.slug}`,
    },
    openGraph: {
      type: "article",
      siteName: siteData.brandName,
      url: `${baseUrl}/guides/${guide.slug}`,
      title: guide.title,
      description: guide.excerpt,
      publishedTime: "2026-12-01T00:00:00Z",
      authors: [guide.author],
      images: [ogImg],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.excerpt,
      images: [ogImg],
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const { current, siteData, guidesData } = await getTenantContext();
  const guide = (guidesData.guides as GuideRecord[]).find((g) => g.slug === slug);
  if (!guide) notFound();

  const { accent, softBg, softBorder, softText, pageBg } = current.theme;

  const productByAsin = new Map(siteData.products.map((p) => [p.asin, p]));
  const isListicle = Boolean(guide.listiclePicks && guide.listiclePicks.length > 0);

  const recommendedProducts = guide.recommendedAsins
    .map((asin) => productByAsin.get(asin))
    .filter((p): p is NicheProduct => Boolean(p));

  const heroImgAbs = guide.heroImage.startsWith("http")
    ? guide.heroImage
    : `${current.url}${guide.heroImage}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    image: heroImgAbs,
    datePublished: "2026-12-01T00:00:00Z",
    dateModified: "2026-12-08T00:00:00Z",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${current.url}/guides/${guide.slug}`,
    },
    author: {
      "@type": "Organization",
      name: guide.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteData.brandName,
      url: current.url,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${current.url}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${current.url}/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: `${current.url}/guides/${guide.slug}` },
    ],
  };

  const faqJsonLd =
    guide.faqs && guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen flex flex-col text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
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

      <SiteHeader active="guides" />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-9">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides" className="hover:text-stone-900">
            Guides
          </Link>
          <span>/</span>
          <span style={{ color: accent }}>{guide.category}</span>
        </div>

        <header className="space-y-4">
          <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight leading-[1.12] text-stone-900">
            {guide.title}
          </h1>
          <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
            {guide.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone-500 border-y border-stone-200 py-3">
            <span className="font-bold text-stone-800">By {guide.author}</span>
            <span style={{ color: accent }} className="inline-flex items-center gap-1 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Reviewed by {guide.factCheckedBy}
            </span>
            <span>Updated {guide.updatedAt}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {guide.readTime}
            </span>
          </div>
        </header>

        <div className="rounded-3xl overflow-hidden border border-stone-200 bg-white max-w-xl mx-auto shadow-2xs">
          <img
            src={guide.heroImage}
            alt={guide.heroAlt}
            className="w-full aspect-square object-cover"
          />
        </div>

        {/* TL;DR Box */}
        <section
          style={{ backgroundColor: softBg, borderColor: softBorder }}
          className="border rounded-2xl p-5 sm:p-6 space-y-2"
        >
          <div
            style={{ color: softText }}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Quick Takeaway (TL;DR)
          </div>
          <p className="text-sm sm:text-base text-stone-800 leading-relaxed">
            {guide.tldr}
          </p>
        </section>

        {/* At a Glance Box (for Listicles) */}
        {isListicle && guide.listiclePicks && (
          <section className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-editorial font-bold text-lg text-stone-900">
                Top Picks at a Glance
              </h2>
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                #ad · Jump to Pick
              </span>
            </div>
            <div className="divide-y divide-stone-100">
              {guide.listiclePicks.map((pick, idx) => {
                const product = productByAsin.get(pick.asin);
                if (!product) return null;
                const shortTitle = product.title.split(/[|,(]/)[0].trim();
                return (
                  <div
                    key={pick.asin}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <span
                        style={{ backgroundColor: accent }}
                        className="w-6 h-6 rounded-full text-white text-xs font-extrabold flex items-center justify-center shrink-0"
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <a
                          href={`#pick-${idx + 1}`}
                          className="font-bold text-sm text-stone-900 hover:underline line-clamp-1"
                        >
                          {shortTitle}
                        </a>
                        <p className="text-xs text-stone-500">
                          {pick.pickBadge} · {pick.subtitle}
                        </p>
                      </div>
                    </div>
                    <a
                      href={product.affiliateUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      style={{ backgroundColor: softBg, color: softText }}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-lg shrink-0 self-start sm:self-center hover:opacity-85 transition"
                    >
                      Check Amazon <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Table of Contents */}
        <nav
          aria-label="Table of Contents"
          className="bg-white border border-stone-200 rounded-2xl p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-sm font-extrabold text-stone-900">
            <ListChecks className="w-4 h-4" style={{ color: accent }} />
            In This Guide
          </div>
          {isListicle && guide.listiclePicks ? (
            <ul className="space-y-1.5 text-sm text-stone-600">
              {guide.listiclePicks.map((pick, idx) => {
                const product = productByAsin.get(pick.asin);
                const shortTitle = product
                  ? product.title.split(/[|,(]/)[0].trim()
                  : pick.asin;
                return (
                  <li key={pick.asin}>
                    <a href={`#pick-${idx + 1}`} className="hover:underline">
                      #{idx + 1}. {shortTitle} — {pick.pickBadge}
                    </a>
                  </li>
                );
              })}
              {guide.buyingGuide && (
                <li>
                  <a href="#buying-guide" style={{ color: accent }} className="font-bold hover:underline">
                    {guide.buyingGuide.heading}
                  </a>
                </li>
              )}
              {guide.faqs && guide.faqs.length > 0 && (
                <li>
                  <a href="#faqs" className="font-semibold text-stone-700 hover:underline">
                    Frequently Asked Questions
                  </a>
                </li>
              )}
            </ul>
          ) : (
            <ul className="space-y-1.5 text-sm text-stone-600">
              {guide.sections.map((sec, idx) => (
                <li key={idx}>
                  <a href={`#section-${idx + 1}`} className="hover:underline">
                    {sec.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#recommended-picks" style={{ color: accent }} className="font-bold hover:underline">
                  Editor&apos;s Recommended Picks for This Routine
                </a>
              </li>
            </ul>
          )}
        </nav>

        {/* LISTICLE BODY */}
        {isListicle && guide.listiclePicks ? (
          <div className="space-y-8">
            {guide.listiclePicks.map((pick, idx) => {
              const product = productByAsin.get(pick.asin);
              if (!product) return null;
              const shortTitle = product.title.split(/[|,(]/)[0].trim();

              return (
                <article
                  key={pick.asin}
                  id={`pick-${idx + 1}`}
                  className="bg-white border border-stone-200/90 rounded-3xl p-5 sm:p-8 shadow-2xs space-y-5 scroll-mt-24"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ backgroundColor: accent }}
                        className="px-2.5 py-0.5 rounded-full text-white text-xs font-extrabold"
                      >
                        #{idx + 1}
                      </span>
                      <span
                        style={{ backgroundColor: softBg, color: softText }}
                        className="px-2.5 py-0.5 rounded-full text-xs font-extrabold uppercase tracking-wider"
                      >
                        {pick.pickBadge}
                      </span>
                      <span className="text-xs text-stone-500 font-medium">
                        {product.brand}
                      </span>
                    </div>
                    <h2 className="font-editorial font-bold text-xl sm:text-2xl text-stone-900 leading-snug">
                      {idx + 1}. {shortTitle} — {pick.subtitle}
                    </h2>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <Link
                      href={`/products/${product.slug || product.asin}`}
                      className="w-full sm:w-44 aspect-square rounded-2xl overflow-hidden bg-white p-4 shrink-0 flex items-center justify-center border border-stone-200"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 space-y-4 min-w-0">
                      <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                        {pick.reviewBody}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        <div className="bg-emerald-50/70 border border-emerald-200/70 rounded-2xl p-3.5 space-y-1.5">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                            <ThumbsUp className="w-3.5 h-3.5" />
                            What We Like
                          </p>
                          <ul className="space-y-1">
                            {pick.pros.map((pro, i) => (
                              <li key={i} className="flex items-start gap-1.5 text-xs text-stone-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 space-y-1.5">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5" style={{ color: accent }} />
                            Good to Know
                          </p>
                          <ul className="space-y-1">
                            {pick.cons.map((con, i) => (
                              <li key={i} className="text-xs text-stone-600 leading-relaxed">
                                • {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-3">
                        <a
                          href={product.affiliateUrl}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          style={{ backgroundColor: accent }}
                          className="inline-flex items-center gap-2 text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl hover:opacity-90 transition"
                        >
                          Check Today&apos;s Price on Amazon
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <Link
                          href={`/products/${product.slug || product.asin}`}
                          style={{ color: accent }}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold hover:underline px-2 py-2"
                        >
                          Read Full Review <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        We earn a commission if you make a purchase, at no additional cost to you (#ad).
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}

            {guide.buyingGuide && (
              <section
                id="buying-guide"
                className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 scroll-mt-24"
              >
                <h2 className="font-editorial font-bold text-xl sm:text-2xl text-stone-900">
                  {guide.buyingGuide.heading}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {guide.buyingGuide.points.map((pt, idx) => (
                    <div key={idx} className="space-y-1.5 bg-stone-50 rounded-2xl p-4 border border-stone-200/70">
                      <h3 className="font-bold text-stone-900 text-sm sm:text-base">
                        {pt.title}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {pt.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <>
            <article className="space-y-8">
              {guide.sections.map((sec, idx) => (
                <section
                  key={idx}
                  id={`section-${idx + 1}`}
                  className="space-y-3 scroll-mt-24"
                >
                  <h2 className="font-editorial font-bold text-xl sm:text-2xl text-stone-900">
                    {sec.heading}
                  </h2>
                  <p className="text-stone-700 text-base leading-relaxed">
                    {sec.body}
                  </p>
                  {sec.tip && (
                    <div
                      style={{ backgroundColor: softBg, borderLeftColor: accent }}
                      className="border-l-4 rounded-r-xl px-4 py-3 text-sm text-stone-800"
                    >
                      <span className="font-extrabold">Pro Tip: </span>
                      {sec.tip}
                    </div>
                  )}
                </section>
              ))}
            </article>

            {recommendedProducts.length > 0 && (
              <section id="recommended-picks" className="space-y-5 pt-4 border-t border-stone-200 scroll-mt-24">
                <div className="space-y-1">
                  <h2 className="font-editorial font-bold text-2xl text-stone-900">
                    Editor&apos;s Recommended Essentials
                  </h2>
                  <p className="text-sm text-stone-600">
                    Curated picks that pair directly with the steps in this guide.
                  </p>
                </div>

                <div className="space-y-4">
                  {recommendedProducts.map((product, idx) => {
                    const highlights =
                      product.problemVsSolution?.whyThisWorks?.slice(0, 3) ??
                      product.features.slice(0, 3);
                    return (
                      <div
                        key={product.asin}
                        className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row gap-5 items-start"
                      >
                        <Link
                          href={`/products/${product.slug || product.asin}`}
                          className="w-full sm:w-36 aspect-square rounded-2xl overflow-hidden bg-white p-3.5 border border-stone-200 shrink-0 flex items-center justify-center"
                        >
                          <img
                            src={product.image}
                            alt={product.title}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                        </Link>
                        <div className="flex-1 space-y-3 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              style={{ backgroundColor: accent }}
                              className="text-[11px] font-extrabold text-white px-2 py-0.5 rounded-full"
                            >
                              #{idx + 1}
                            </span>
                            <span
                              style={{ backgroundColor: softBg, color: softText }}
                              className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                            >
                              {product.badge || "Verified Favorite"}
                            </span>
                            <span className="text-xs text-stone-500 font-medium">
                              {product.brand}
                            </span>
                          </div>
                          <h3 className="font-editorial font-bold text-lg text-stone-900 leading-snug">
                            {product.title.split(/[|,(]/)[0].trim()}
                          </h3>
                          <p className="text-sm text-stone-600">
                            {product.bestFor || product.reviewSummary}
                          </p>
                          <ul className="space-y-1.5">
                            {highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-stone-700">
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accent }} />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-2 flex flex-wrap items-center gap-3">
                            <a
                              href={product.affiliateUrl}
                              target="_blank"
                              rel="nofollow sponsored noopener noreferrer"
                              style={{ backgroundColor: accent }}
                              className="inline-flex items-center gap-2 text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl hover:opacity-90 transition"
                            >
                              Check Today&apos;s Price on Amazon
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            <Link
                              href={`/products/${product.slug || product.asin}`}
                              style={{ color: accent }}
                              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold hover:underline px-2 py-2"
                            >
                              Read Full Review <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                          <p className="text-[11px] text-stone-400">
                            We earn a commission if you make a purchase, at no additional cost to you (#ad).
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )}

        {/* FAQs */}
        {guide.faqs && guide.faqs.length > 0 && (
          <section id="faqs" className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 scroll-mt-24">
            <h2 className="font-editorial font-bold text-xl sm:text-2xl text-stone-900">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {guide.faqs.map((faq, i) => (
                <div key={i} className="space-y-1.5 border-b border-stone-100 last:border-0 pb-4 last:pb-0">
                  <h3 className="font-bold text-stone-900 text-sm sm:text-base">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <Link
            href="/guides"
            style={{ color: accent }}
            className="inline-flex items-center gap-2 text-sm font-extrabold hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All {siteData.niche} Guides
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
