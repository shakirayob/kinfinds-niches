import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { getTenantContext } from "@/lib/tenant";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { current, siteData } = await getTenantContext();
  return {
    title: `Privacy Policy & Affiliate Disclosure — ${siteData.brandName}`,
    description: `Privacy policy, cookie information, and Amazon Associates affiliate disclosure for ${siteData.brandName}.`,
    alternates: {
      canonical: `${current.url}/privacy`,
    },
  };
}

export default async function PrivacyPage() {
  const { current, siteData } = await getTenantContext();
  const { accent, pageBg } = current.theme;
  const hostLabel = current.url.replace(/^https?:\/\//, "");

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen flex flex-col text-stone-900">
      <SiteHeader active="privacy" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-5 py-10 sm:py-14 space-y-8">
        <div className="space-y-2">
          <div style={{ color: accent }} className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            Transparency &amp; Policies
          </div>
          <h1 className="font-editorial font-bold text-3xl sm:text-4xl tracking-tight text-stone-900">
            Privacy Policy &amp; Affiliate Disclosure
          </h1>
          <p className="text-xs text-stone-500">Last Updated: December 2026</p>
        </div>

        <section className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 text-sm sm:text-base text-stone-700 leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-stone-900">
              Amazon Associates Affiliate Disclosure
            </h2>
            <p>
              {siteData.brandName} ({hostLabel}) is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. When you click an affiliate link and make a purchase, we may earn a small commission at no additional cost to you (#ad).
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-stone-900">
              Pricing &amp; Availability Notice
            </h2>
            <p>
              Product prices, Prime shipping eligibility, and stock availability on Amazon change frequently. Always check the live Amazon product listing for current pricing and details before completing a purchase.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-stone-900">
              Cookies &amp; Analytics
            </h2>
            <p>
              We do not sell personal information. Standard web analytics and third-party affiliate links (such as Amazon and Gumroad) may use cookies to attribute referrals and measure site performance in accordance with their own privacy policies.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-editorial font-bold text-lg text-stone-900">
              Editorial Disclaimer
            </h2>
            <p>{current.disclaimerNote}</p>
          </div>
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
