import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import { getTenantContext } from "@/lib/tenant";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { current, siteData } = await getTenantContext();
  return {
    title: `About Us — ${siteData.brandName}`,
    description: current.aboutParagraph,
    alternates: {
      canonical: `${current.url}/about`,
    },
  };
}

export default async function AboutPage() {
  const { current, siteData } = await getTenantContext();
  const { accent, softBg, softText, pageBg } = current.theme;

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen flex flex-col text-stone-900">
      <SiteHeader active="about" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-10 sm:py-14 space-y-8">
        <div className="space-y-3">
          <div
            style={{ backgroundColor: softBg, color: softText }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            About {siteData.brandName}
          </div>
          <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight text-stone-900">
            Calm, Practical {siteData.niche}
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
            {current.aboutParagraph}
          </p>
        </div>

        <section className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-editorial font-bold text-xl text-stone-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" style={{ color: accent }} />
            How We Curate Products &amp; Guides
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
              <span>
                <strong>Problem-First Research:</strong> Every guide starts with real household bottlenecks before recommending any product.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
              <span>
                <strong>Material &amp; Durability Standards:</strong> We prioritize {current.materialsNote}.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
              <span>
                <strong>Transparent Reader Support:</strong> As an Amazon Associate, we earn from qualifying purchases (#ad) at zero extra cost to readers.
              </span>
            </li>
          </ul>
        </section>

        <Link
          href="/"
          style={{ color: accent }}
          className="inline-flex items-center gap-2 text-sm font-extrabold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {siteData.brandName}
        </Link>
      </main>

      <SiteFooter />
    </div>
  );
}
