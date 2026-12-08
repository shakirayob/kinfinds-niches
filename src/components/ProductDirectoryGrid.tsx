"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, ArrowUp, X, Sparkles } from "lucide-react";
import { useNiche } from "@/components/NicheContext";

export interface DirectoryProduct {
  asin: string;
  slug?: string;
  title: string;
  brand?: string;
  category?: string;
  badge?: string;
  image: string;
  aiImages?: string[];
  aiImageAlt?: string;
  rating?: number;
  reviewCount?: number;
  boughtPastMonth?: string;
  features: string[];
}

export default function ProductDirectoryGrid({
  products,
}: {
  products: DirectoryProduct[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showTop, setShowTop] = useState(false);
  const [roomAsins, setRoomAsins] = useState<Record<string, boolean>>({});

  const { current } = useNiche();
  const { accent, softBg, softBorder, softText, pageBg } = current.theme;

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 280;
      setShowTop(window.scrollY > 480 && !nearBottom);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories = useMemo(() => {
    const cats = new Set<string>(["All"]);
    for (const p of products) {
      if (p.category) cats.add(p.category);
    }
    return Array.from(cats);
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === "All" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        p.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [products, activeCategory, query]);

  return (
    <div id="catalog" className="space-y-5 scroll-mt-20">
      {/* Sticky Clean Filter & Search Bar */}
      <div
        style={{ backgroundColor: `${pageBg}F2`, borderColor: softBorder }}
        className="sticky top-15 z-20 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 backdrop-blur-md border-y space-y-2.5"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${products.length} curated ${current.shortName.toLowerCase()} picks...`}
              className="w-full bg-white border border-stone-200 rounded-full pl-9 pr-8 py-2 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-500 shadow-2xs"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <span className="text-xs font-extrabold text-stone-500 whitespace-nowrap">
            {filtered.length} {filtered.length === 1 ? "pick" : "picks"}
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                style={
                  isActive
                    ? { backgroundColor: accent, color: "#FFFFFF", borderColor: accent }
                    : undefined
                }
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                  isActive
                    ? "shadow-2xs"
                    : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp E-Commerce White-Background 2-Col Mobile / 3-Col Desktop Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {filtered.map((product) => {
          const href = `/products/${product.slug || product.asin}`;
          const hasRoomImg = Boolean(product.aiImages?.[0]);
          const showRoom = Boolean(hasRoomImg && roomAsins[product.asin]);
          const imgSrc = showRoom ? product.aiImages![0] : product.image;
          const altText =
            showRoom && product.aiImageAlt ? product.aiImageAlt : product.title;
          const shortTitle = product.title.split(/[|,(]/)[0].trim();

          return (
            <Link
              key={product.asin}
              href={href}
              className="group bg-white border border-stone-200/90 hover:border-stone-300 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xs hover:shadow-lg hover:-translate-y-0.5 transition duration-200 flex flex-col"
            >
              <div
                className={`relative aspect-square w-full bg-white flex items-center justify-center border-b border-stone-100 overflow-hidden ${
                  showRoom ? "" : "p-4 sm:p-7"
                }`}
              >
                {product.badge && (
                  <span
                    style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
                    className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 border text-[10px] sm:text-[11px] font-extrabold px-2 sm:px-2.5 py-0.5 rounded-full max-w-[70%] truncate"
                  >
                    {product.badge}
                  </span>
                )}

                {hasRoomImg && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setRoomAsins((prev) => ({ ...prev, [product.asin]: !prev[product.asin] }));
                    }}
                    title={showRoom ? "Switch to clean product photo" : "Peek in real room"}
                    className="absolute bottom-2 right-2 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 hover:bg-stone-900 hover:text-white border border-stone-200 text-[10px] font-bold text-stone-700 shadow-2xs transition cursor-pointer"
                  >
                    <Sparkles className="w-2.5 h-2.5" style={{ color: accent }} />
                    <span>{showRoom ? "Product" : "Room"}</span>
                  </button>
                )}

                <img
                  src={imgSrc.replace("._AC_SL1000_.", "._AC_SL500_.")}
                  alt={altText}
                  loading="lazy"
                  decoding="async"
                  className={
                    showRoom
                      ? "w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      : "max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
                  }
                />
              </div>

              <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-2.5">
                <div className="space-y-1">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-stone-400 truncate">
                    {product.category || product.brand || "Curated Pick"}
                  </p>
                  <h3 className="font-bold text-stone-900 text-[13px] sm:text-base leading-snug line-clamp-2 group-hover:underline">
                    {shortTitle}
                  </h3>
                  <p className="hidden sm:line-clamp-2 text-xs text-stone-500 leading-relaxed pt-0.5">
                    {product.features[0]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                  <span className="text-[10px] sm:text-xs font-semibold text-stone-400">
                    Honest Review
                  </span>
                  <span
                    style={{ color: accent }}
                    className="inline-flex items-center gap-0.5 text-[11px] sm:text-xs font-extrabold"
                  >
                    Details <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Footer-Safe Back-to-Top Pill */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          style={{ backgroundColor: accent }}
          className="fixed bottom-5 right-4 z-30 text-white font-extrabold text-xs px-3.5 py-2.5 rounded-full shadow-lg inline-flex items-center gap-1 hover:opacity-90 transition cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Top
        </button>
      )}
    </div>
  );
}
