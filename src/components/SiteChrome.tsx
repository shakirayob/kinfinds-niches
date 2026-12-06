"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookMarked, BookOpen, Menu, X } from "lucide-react";
import { useNiche } from "@/components/NicheContext";

export function PinterestLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

type SiteHeaderProps = {
  active?: "catalog" | "guides" | "about" | "privacy" | "product";
  productAffiliateUrl?: string;
};

export function SiteHeader({ active = "catalog", productAffiliateUrl }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const { current, siteData, network } = useNiche();
  const { accent, softBg, softBorder, softText, pageBg } = current.theme;
  const pinterestUrl = siteData.pinterestUrl || current.pinterestUrl;
  const ebook = siteData.ebook;

  return (
    <header
      style={{ backgroundColor: `${pageBg}EB`, borderBottomColor: softBorder }}
      className="sticky top-0 z-40 backdrop-blur-md border-b"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {active === "product" && (
            <Link
              href="/"
              aria-label="Back to catalog"
              style={{ color: accent, backgroundColor: softBg }}
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
          )}

          <Link href="/" className="inline-flex items-center gap-2 min-w-0 group">
            <img
              src="/images/brand-icon.png"
              alt={`${siteData.brandName} logo`}
              style={{ borderColor: softBorder }}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl object-cover border shrink-0 shadow-2xs"
            />
            <div className="min-w-0">
              <span className="font-editorial font-bold text-[15px] sm:text-lg tracking-tight text-stone-900 block truncate">
                {siteData.brandName}
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-bold text-stone-600">
          <Link
            href="/"
            style={active === "catalog" ? { color: accent } : undefined}
            className="hover:text-stone-900 transition"
          >
            Catalog
          </Link>
          <Link
            href="/guides"
            style={active === "guides" ? { color: accent } : undefined}
            className="inline-flex items-center gap-1.5 hover:text-stone-900 transition"
          >
            <BookOpen className="w-3.5 h-3.5" style={{ color: accent }} />
            Guides
          </Link>
          {ebook?.gumroadUrl && (
            <a
              href={ebook.gumroadUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border hover:opacity-85 transition"
            >
              <BookMarked className="w-3.5 h-3.5" />
              Playbook
            </a>
          )}
          <Link
            href="/about"
            style={active === "about" ? { color: accent } : undefined}
            className="hover:text-stone-900 transition"
          >
            About
          </Link>
          <a
            href={network.hubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-500 hover:text-stone-900 inline-flex items-center gap-0.5 transition"
          >
            KinFinds <ArrowUpRight className="w-3 h-3" />
          </a>

          {pinterestUrl && (
            <a
              href={pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Pinterest"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 hover:border-[#E60023] text-stone-800 hover:text-[#E60023] transition shadow-2xs"
            >
              <PinterestLogo className="w-3.5 h-3.5 text-[#E60023]" />
              <span>Pin</span>
            </a>
          )}

          {productAffiliateUrl && (
            <a
              href={productAffiliateUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              style={{ backgroundColor: accent }}
              className="inline-flex items-center gap-1 text-white font-extrabold px-3.5 py-2 rounded-xl hover:opacity-90 transition"
            >
              Amazon <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <Link
            href="/guides"
            style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
            className="px-2.5 py-1.5 rounded-full border text-xs font-extrabold whitespace-nowrap"
          >
            Guides
          </Link>
          {pinterestUrl && (
            <a
              href={pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-[#E60023]"
            >
              <PinterestLogo className="w-4 h-4" />
            </a>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            style={{ borderColor: softBorder }}
            className="w-8 h-8 rounded-xl bg-white border flex items-center justify-center text-stone-800 cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          style={{ backgroundColor: pageBg, borderTopColor: softBorder }}
          className="md:hidden border-t px-4 py-4 space-y-4 shadow-xl max-h-[78vh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 gap-2 text-xs font-extrabold">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="p-3 rounded-xl bg-white border border-stone-200 text-stone-900"
            >
              {current.emoji} Product Catalog
            </Link>
            <Link
              href="/guides"
              onClick={() => setOpen(false)}
              className="p-3 rounded-xl bg-white border border-stone-200 text-stone-900"
            >
              📖 Room Guides ({current.guideCount})
            </Link>
            {ebook?.gumroadUrl && (
              <a
                href={ebook.gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
                className="col-span-2 p-3 rounded-xl border flex items-center justify-between"
              >
                <span className="truncate">✨ {ebook.title} (Free 10-Pg Peek)</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>

          <div className="space-y-2 pt-2 border-t border-stone-200/70">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
              Switch KinFinds Space ({network.niches.length})
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <a
                href={network.hubUrl}
                className="col-span-2 px-3 py-2 rounded-xl bg-white border border-stone-200 text-xs font-bold text-stone-800 text-center"
              >
                ✦ All {network.niches.length} Spaces · KinFinds Hub
              </a>
              {network.niches
                .filter((n) => n.slug !== current.slug)
                .map((n) => (
                  <a
                    key={n.slug}
                    href={n.url}
                    style={{ backgroundColor: n.theme.softBg, color: n.theme.softText, borderColor: n.theme.softBorder }}
                    className="px-2.5 py-2 rounded-xl border text-xs font-bold truncate"
                  >
                    {n.emoji} {n.shortName}
                  </a>
                ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-stone-200/70 text-xs font-semibold text-stone-600">
            <div className="flex gap-4">
              <Link href="/about" onClick={() => setOpen(false)}>
                About
              </Link>
              <Link href="/privacy" onClick={() => setOpen(false)}>
                Privacy &amp; #ad
              </Link>
            </div>
            {pinterestUrl && (
              <a
                href={pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#E60023]"
              >
                <PinterestLogo className="w-3.5 h-3.5" />
                Pinterest
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter({ extraBottomPad = false }: { extraBottomPad?: boolean }) {
  const { current, siteData, network } = useNiche();
  const { accent, softBg, softBorder, softText } = current.theme;
  const pinterestUrl = siteData.pinterestUrl || current.pinterestUrl;
  const pinterestHandle = siteData.pinterestHandle || current.pinterestHandle || "Pinterest";
  const otherNiches = network.niches.filter((n) => n.slug !== current.slug);

  return (
    <footer
      style={{ borderTopColor: softBorder }}
      className={`bg-white border-t mt-14 ${extraBottomPad ? "pb-24 sm:pb-10" : "pb-12"}`}
    >
      <div className="max-w-6xl mx-auto px-5 pt-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/brand-icon.png"
                alt={`${siteData.brandName} logo`}
                style={{ borderColor: softBorder }}
                className="w-8 h-8 rounded-xl object-cover border"
              />
              <span className="font-editorial font-bold text-xl text-stone-900">
                {siteData.brandName}
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-sm">
              {siteData.tagline}. Part of the independent{" "}
              <a href={network.hubUrl} className="font-bold underline hover:opacity-80" style={{ color: accent }}>
                {network.hubName}
              </a>{" "}
              home curation network.
            </p>
            {pinterestUrl && (
              <a
                href={pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFF5F5] border border-[#F8D0D4] hover:border-[#E60023] text-xs font-extrabold text-[#B8001C] transition"
              >
                <PinterestLogo className="w-4 h-4 text-[#E60023]" />
                <span>Follow {pinterestHandle} on Pinterest</span>
              </a>
            )}
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
              This Space
            </p>
            <ul className="space-y-2 text-xs sm:text-sm font-bold text-stone-700">
              <li>
                <Link href="/" className="hover:underline">
                  Product Catalog ({current.productCount})
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:underline">
                  Practical Guides ({current.guideCount})
                </Link>
              </li>
              {siteData.ebook?.gumroadUrl && (
                <li>
                  <a
                    href={siteData.ebook.gumroadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: accent }}
                    className="hover:underline"
                  >
                    📖 {siteData.ebook.title}
                  </a>
                </li>
              )}
              <li>
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:underline">
                  Privacy &amp; Disclosure
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
              More KinFinds Spaces
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href={network.hubUrl}
                className="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-800 transition"
              >
                ✦ KinFinds Hub
              </a>
              {otherNiches
                .slice(0, 6)
                .map((n) => (
                  <a
                    key={n.slug}
                    href={n.url}
                    style={{ backgroundColor: n.theme.softBg, color: n.theme.softText, borderColor: n.theme.softBorder }}
                    className="px-3 py-1.5 rounded-full border text-xs font-bold hover:opacity-85 transition"
                  >
                    {n.emoji} {n.shortName}
                  </a>
                ))}
              {otherNiches.length > 6 && (
                <a
                  href={network.hubUrl}
                  className="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-800 transition"
                >
                  All {network.niches.length} Niches →
                </a>
              )}
              <a
                href={network.shopUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
                className="px-3 py-1.5 rounded-full border text-xs font-bold hover:opacity-85 transition"
              >
                📚 {network.shopName}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {siteData.brandName}</p>
          <p className="max-w-md sm:text-right">
            Disclosure: As an Amazon Associate, we earn from qualifying purchases made through links on this site (#ad).
          </p>
        </div>
      </div>
    </footer>
  );
}
