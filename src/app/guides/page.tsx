import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { getTenantContext } from "@/lib/tenant";
import { EbookPromoCard } from "@/components/EbookPromoCard";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { current, siteData } = await getTenantContext();
  return {
    title: `${siteData.niche} Guides & Tips — ${siteData.brandName}`,
    description: current.guidesSubtitle,
    alternates: {
      canonical: `${current.url}/guides`,
    },
  };
}

export default async function GuidesIndexPage() {
  const { current, siteData, guidesData } = await getTenantContext();
  const guides = guidesData.guides;
  const { accent, softBg, softBorder, softText, pageBg } = current.theme;

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen flex flex-col text-stone-900">
      <SiteHeader active="guides" />

      <header
        style={{
          backgroundImage: `linear-gradient(180deg, ${softBg} 0%, #FFFFFF 70%, ${pageBg} 100%)`,
          borderBottomColor: softBorder,
        }}
        className="border-b py-10 sm:py-14 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto space-y-3">
          <div
            style={{ color: softText, borderColor: softBorder }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border text-xs font-extrabold uppercase tracking-wider"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {guides.length} Step-by-Step Room Guides
          </div>
          <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight text-stone-900">
            Practical {siteData.niche} Guides
          </h1>
          <p className="text-stone-600 max-w-2xl text-sm sm:text-base leading-relaxed">
            {current.guidesSubtitle}
          </p>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden flex flex-col hover:shadow-lg transition group"
            >
              <div className="aspect-[16/10] w-full bg-stone-100 overflow-hidden">
                <img
                  src={guide.heroImage}
                  alt={guide.heroAlt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                    <span
                      style={{ backgroundColor: softBg, color: softText }}
                      className="px-2.5 py-0.5 rounded-full font-extrabold"
                    >
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="font-editorial font-bold text-lg sm:text-xl text-stone-900 leading-snug group-hover:underline">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-stone-600 line-clamp-3 leading-relaxed">
                    {guide.excerpt}
                  </p>
                </div>
                <span style={{ color: accent }} className="inline-flex items-center gap-1 text-xs font-extrabold">
                  Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <EbookPromoCard ebook={siteData.ebook} />
      </main>

      <SiteFooter />
    </div>
  );
}
