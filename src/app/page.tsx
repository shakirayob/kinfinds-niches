import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Star } from "lucide-react";
import { getTenantContext } from "@/lib/tenant";
import ProductDirectoryGrid from "@/components/ProductDirectoryGrid";
import { EbookPromoCard } from "@/components/EbookPromoCard";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { current, siteData } = await getTenantContext();
  return {
    title: `${siteData.brandName} — ${siteData.niche} Product Guides & Setup Tips`,
    description: siteData.tagline,
    alternates: {
      canonical: `${current.url}/`,
    },
  };
}

export default async function HomePage() {
  const { current, siteData, guidesData } = await getTenantContext();
  const products = siteData.products;
  const featured = products[0];
  const { accent, softBg, softBorder, softText, pageBg } = current.theme;

  const usedTopCategories = new Set<string>(featured?.category ? [featured.category] : []);
  const topRated: typeof products = [];
  for (const item of products) {
    if (topRated.length >= 3) break;
    if (featured && item.asin === featured.asin) continue;
    const cat = item.category || "Picks";
    if (usedTopCategories.has(cat)) continue;
    usedTopCategories.add(cat);
    topRated.push(item);
  }

  const shownAsins = new Set<string>([
    ...(featured ? [featured.asin] : []),
    ...topRated.map((p) => p.asin),
  ]);
  const byCategory = new Map<string, typeof products>();
  for (const p of products) {
    const cat = p.category || "Picks";
    const list = byCategory.get(cat) ?? [];
    list.push(p);
    byCategory.set(cat, list);
  }
  const catOrder = [...byCategory.keys()].sort((a, b) => {
    const aShown = usedTopCategories.has(a) ? 1 : 0;
    const bShown = usedTopCategories.has(b) ? 1 : 0;
    return aShown - bShown;
  });
  const diversifiedProducts: typeof products = [];
  const deferredShown: typeof products = [];
  let added = true;
  while (added) {
    added = false;
    for (const cat of catOrder) {
      const q = byCategory.get(cat);
      if (q && q.length > 0) {
        const next = q.shift()!;
        if (shownAsins.has(next.asin) && diversifiedProducts.length < 6) {
          deferredShown.push(next);
        } else {
          diversifiedProducts.push(next);
        }
        added = true;
      }
    }
  }
  const orderedCatalog = [...diversifiedProducts, ...deferredShown];

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen flex flex-col text-stone-900">
      <SiteHeader active="catalog" />

      {/* Warm Editorial Niche Hero */}
      <header
        style={{
          backgroundImage: `linear-gradient(180deg, ${softBg} 0%, #FFFFFF 60%, ${pageBg} 100%)`,
          borderBottomColor: softBorder,
        }}
        className="border-b"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div
              style={{ color: softText, borderColor: softBorder }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border text-xs font-extrabold uppercase tracking-wider shadow-2xs"
            >
              <span>{current.emoji}</span>
              <span>{siteData.niche}</span>
            </div>

            <h1 className="font-editorial font-bold text-3xl sm:text-5xl tracking-tight leading-[1.08] text-stone-900">
              {current.heroHeadline}
            </h1>

            <p className="text-stone-600 text-[15px] sm:text-lg max-w-xl leading-relaxed">
              {siteData.tagline}. Compare {products.length} top-rated Amazon picks &amp; {guidesData.guides.length} step-by-step setup guides.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#catalog"
                style={{ backgroundColor: accent }}
                className="inline-flex items-center gap-1.5 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl hover:opacity-90 transition shadow-xs"
              >
                Browse {products.length} Picks <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/guides"
                style={{ borderColor: softBorder }}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-stone-50 text-stone-800 border font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition"
              >
                <BookOpen className="w-4 h-4" style={{ color: accent }} />
                {guidesData.guides.length} Setup Guides
              </Link>
            </div>
          </div>

          {featured && (
            <Link
              href={`/products/${featured.slug || featured.asin}`}
              style={{ borderColor: softBorder }}
              className="lg:col-span-5 bg-white border-2 rounded-3xl p-4 sm:p-5 flex items-center gap-4 shadow-sm hover:shadow-lg transition group"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-stone-50 rounded-2xl overflow-hidden shrink-0 border border-stone-100 flex items-center justify-center">
                <img
                  src={featured.aiImages?.[0] || featured.image}
                  alt={featured.aiImages?.[0] && featured.aiImageAlt ? featured.aiImageAlt : featured.title}
                  className={
                    featured.aiImages?.[0]
                      ? "w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      : "max-h-full max-w-full object-contain p-2.5"
                  }
                />
              </div>
              <div className="min-w-0 space-y-1.5">
                <span
                  style={{ backgroundColor: softBg, color: softText }}
                  className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                >
                  <Star className="w-3 h-3 fill-current" />
                  Featured Product Guide
                </span>
                <h2 className="font-editorial font-bold text-stone-900 text-base sm:text-lg leading-snug line-clamp-2 group-hover:underline">
                  {featured.title.split(/[|,(]/)[0].trim()}
                </h2>
                <span
                  style={{ color: accent }}
                  className="inline-flex items-center gap-1 text-xs font-extrabold"
                >
                  Read Product Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12 sm:space-y-16">
        {topRated.length > 0 && (
          <section aria-label={`Top Rated for ${current.audiencePlural}`} className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-editorial font-bold text-lg sm:text-xl text-stone-900 flex items-center gap-2">
                <span>{current.emoji}</span>
                <span>Reader Favorites by Category</span>
              </h2>
              <span className="text-[11px] font-semibold text-stone-400 whitespace-nowrap">
                Research-Based Guides · #ad
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {topRated.map((item) => (
                <Link
                  key={item.asin}
                  href={`/products/${item.slug || item.asin}`}
                  className="bg-white border border-stone-200/90 hover:border-stone-300 rounded-2xl p-3.5 flex items-center gap-3.5 hover:shadow-md transition"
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
                    <span
                      style={{ backgroundColor: softBg, color: softText }}
                      className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                    >
                      {item.badge || item.category || "Top Pick"}
                    </span>
                    <h3 className="text-sm font-bold text-stone-900 line-clamp-2 leading-snug">
                      {item.title.split(/[|,(]/)[0].trim()}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <ProductDirectoryGrid products={orderedCatalog} />

        {/* Room Setup Guides */}
        <section aria-label={`Practical ${siteData.niche} Guides`} className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <span style={{ color: accent }} className="text-xs font-extrabold uppercase tracking-wider">
                Step-by-Step Ideas
              </span>
              <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-stone-900">
                Practical {current.shortName} Setup Guides
              </h2>
            </div>
            <Link
              href="/guides"
              style={{ color: accent }}
              className="text-xs sm:text-sm font-extrabold hover:underline inline-flex items-center gap-1 shrink-0"
            >
              All {guidesData.guides.length} Guides <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guidesData.guides.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col hover:shadow-lg transition group"
              >
                <div className="aspect-[16/10] w-full bg-stone-100 overflow-hidden">
                  <img
                    src={guide.heroImage}
                    alt={guide.heroAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-stone-500">
                      <span style={{ color: accent }} className="font-extrabold">
                        {guide.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {guide.readTime}
                      </span>
                    </div>
                    <h3 className="font-editorial font-bold text-base sm:text-lg text-stone-900 leading-snug line-clamp-2 group-hover:underline">
                      {guide.title}
                    </h3>
                  </div>
                  <span style={{ color: accent }} className="inline-flex items-center gap-1 text-xs font-extrabold">
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <EbookPromoCard ebook={siteData.ebook} />

        {/* Niche-Specific Editorial Buying Guide */}
        {current.buyingGuidePoints.length > 0 && (
          <section className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 space-y-6">
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-stone-900">
              How to Choose the Right {siteData.niche}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-sm sm:text-base text-stone-600 leading-relaxed">
              {current.buyingGuidePoints.map((pt) => (
                <div key={pt.title} className="space-y-2">
                  <h3 className="font-bold text-stone-900 text-base sm:text-lg">{pt.title}</h3>
                  <p>{pt.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
