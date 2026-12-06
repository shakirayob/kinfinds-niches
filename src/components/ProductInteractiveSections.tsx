"use client";

import { useState } from "react";
import { ArrowRight, Plus, Minus, HelpCircle } from "lucide-react";
import { useNiche } from "@/components/NicheContext";

export interface UseCaseTab {
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export function UseCaseSwitcher({
  tabs,
  affiliateUrl,
}: {
  tabs: UseCaseTab[];
  affiliateUrl: string;
}) {
  const [active, setActive] = useState(0);
  const { current: nicheMeta } = useNiche();
  if (!tabs || tabs.length === 0) return null;
  const current = tabs[active] || tabs[0];
  const { accent, softBg, softBorder, softText } = nicheMeta.theme;

  return (
    <section className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-9 shadow-2xs space-y-5">
      <div className="space-y-1">
        <h2 className="font-editorial font-bold text-2xl text-stone-900 tracking-tight">
          3 Practical Ways {nicheMeta.audiencePlural} Use This Daily
        </h2>
        <p className="text-sm text-stone-600">
          Tap a setup below to see how it fits real everyday routines.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2" role="tablist" aria-label="Product usage scenarios">
        {tabs.map((tab, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={tab.tabLabel}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(idx)}
              style={isActive ? { backgroundColor: accent, color: "#FFFFFF" } : undefined}
              className={`px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-sm font-bold transition cursor-pointer text-center leading-tight ${
                isActive ? "shadow-2xs" : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      <div
        style={{ backgroundColor: softBg, borderColor: softBorder }}
        className="border rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
      >
        <div className="space-y-2 max-w-2xl">
          <span
            style={{ color: softText }}
            className="inline-block text-[11px] font-extrabold uppercase tracking-wider bg-white/80 px-3 py-0.5 rounded-full"
          >
            {current.eyebrow}
          </span>
          <h3 className="font-editorial font-bold text-lg sm:text-xl text-stone-900">
            {current.title}
          </h3>
          <p className="text-sm text-stone-700 leading-relaxed">
            {current.description}
          </p>
        </div>
        <a
          href={affiliateUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          style={{ backgroundColor: accent }}
          className="shrink-0 inline-flex items-center justify-center gap-2 text-white font-extrabold text-sm px-5 py-3.5 rounded-xl hover:opacity-90 transition"
        >
          See It on Amazon
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { current } = useNiche();
  if (!faqs || faqs.length === 0) return null;
  const { accent, softBg } = current.theme;

  return (
    <section className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-9 shadow-2xs space-y-5">
      <div className="flex items-center gap-2.5">
        <HelpCircle className="w-5 h-5" style={{ color: accent }} />
        <h2 className="font-editorial font-bold text-2xl text-stone-900 tracking-tight">
          Quick Questions Before You Buy
        </h2>
      </div>

      <div className="divide-y divide-stone-200 border-t border-stone-200">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.q} className="py-4">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left font-bold text-stone-900 text-sm sm:text-base transition cursor-pointer"
              >
                <span>{faq.q}</span>
                <span
                  style={isOpen ? { backgroundColor: softBg, color: accent } : undefined}
                  className="shrink-0 w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-700"
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
              {isOpen && (
                <p className="mt-3 text-sm text-stone-600 leading-relaxed pr-6">
                  {faq.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
