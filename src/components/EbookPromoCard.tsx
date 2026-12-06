"use client";

import { ArrowRight, BookMarked, Check } from "lucide-react";
import { useNiche } from "@/components/NicheContext";

export type EbookConfig = {
  title?: string;
  subtitle?: string;
  priceLabel?: string;
  gumroadUrl?: string;
  chapters?: string[];
  coverImage?: string;
};

export function EbookPromoCard({ ebook }: { ebook?: EbookConfig | null }) {
  if (!ebook || !ebook.gumroadUrl || !ebook.title) return null;

  const { current } = useNiche();
  const coverSrc = ebook.coverImage || "/images/playbook-cover.jpg";
  const { accent, softBg, softBorder, softText } = current.theme;

  return (
    <section
      aria-label="Digital Playbook"
      style={{ backgroundColor: softBg, borderColor: softBorder }}
      className="border-2 rounded-3xl p-5 sm:p-8 shadow-2xs"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 flex-1 min-w-0">
          <a
            href={ebook.gumroadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-26 sm:w-32 aspect-[2/3] rounded-2xl overflow-hidden border-2 border-white shadow-md bg-white shrink-0 hover:scale-[1.02] transition self-start sm:self-center"
          >
            <img
              src={coverSrc}
              alt={`${ebook.title} playbook cover`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </a>

          <div className="space-y-2.5 min-w-0 flex-1">
            <div
              style={{ color: softText }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-[11px] font-extrabold uppercase tracking-wider"
            >
              <BookMarked className="w-3.5 h-3.5" />
              Free 10-Page Flipbook Preview · {ebook.priceLabel || "$4.99"}
            </div>
            <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-stone-900 tracking-tight">
              {ebook.title}
            </h2>
            {ebook.subtitle && (
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {ebook.subtitle}
              </p>
            )}
            {ebook.chapters && ebook.chapters.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs font-semibold text-stone-800">
                {ebook.chapters.slice(0, 5).map((ch, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accent }} />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
          <a
            href={ebook.gumroadUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: accent }}
            className="inline-flex items-center gap-2 text-white font-extrabold text-sm px-5 py-3.5 rounded-2xl hover:opacity-90 transition shadow-sm"
          >
            <span>📖 Flip First 10 Pages Free</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <span className="text-[11px] text-stone-600 font-semibold">
            Full 5-Ch. PDF + EPUB · {ebook.priceLabel || "$4.99"}
          </span>
        </div>
      </div>
    </section>
  );
}
