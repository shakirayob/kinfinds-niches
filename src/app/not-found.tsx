import Link from "next/link";
import { getTenantContext } from "@/lib/tenant";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

export default async function NotFound() {
  const { current } = await getTenantContext();
  const { accent, softBg, softText, pageBg } = current.theme;

  return (
    <div style={{ backgroundColor: pageBg }} className="min-h-screen flex flex-col text-stone-900">
      <SiteHeader />
      <main className="flex-1 max-w-xl w-full mx-auto px-5 py-16 text-center space-y-5">
        <span
          style={{ backgroundColor: softBg, color: softText }}
          className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider"
        >
          404 · Page Not Found
        </span>
        <h1 className="font-editorial font-bold text-3xl sm:text-4xl text-stone-900">
          Hmm, that pick moved.
        </h1>
        <p className="text-sm sm:text-base text-stone-600">
          Browse our full curated catalog or practical room setup guides below:
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            style={{ backgroundColor: accent }}
            className="px-5 py-3 rounded-xl text-white text-sm font-extrabold"
          >
            Browse Catalog
          </Link>
          <Link
            href="/guides"
            className="px-5 py-3 rounded-xl bg-white border border-stone-200 text-stone-800 text-sm font-bold"
          >
            Read Guides
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
