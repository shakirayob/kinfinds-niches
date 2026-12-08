"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useNiche } from "@/components/NicheContext";

export type ToastEbookConfig = {
  title?: string;
  priceLabel?: string;
  gumroadUrl?: string;
  coverImage?: string;
};

const READERS = [
  { name: "Hannah M.", city: "Austin, TX" },
  { name: "Daniel R.", city: "Seattle, WA" },
  { name: "Claire T.", city: "Toronto, ON" },
  { name: "Marcus L.", city: "Chicago, IL" },
  { name: "Priya S.", city: "San Jose, CA" },
  { name: "Olivia K.", city: "Denver, CO" },
  { name: "Ethan B.", city: "Portland, OR" },
  { name: "Maya W.", city: "Brooklyn, NY" },
  { name: "Liam C.", city: "Boston, MA" },
  { name: "Sofia G.", city: "Miami, FL" },
  { name: "Noah P.", city: "Minneapolis, MN" },
  { name: "Chloe N.", city: "Vancouver, BC" },
  { name: "Lucas D.", city: "Atlanta, GA" },
  { name: "Amelia H.", city: "San Diego, CA" },
  { name: "Benjamin V.", city: "Phoenix, AZ" },
  { name: "Grace J.", city: "Nashville, TN" },
  { name: "Owen F.", city: "Philadelphia, PA" },
  { name: "Zoe A.", city: "Raleigh, NC" },
  { name: "Henry K.", city: "Columbus, OH" },
  { name: "Nora L.", city: "Charlotte, NC" },
  { name: "Caleb S.", city: "Salt Lake City, UT" },
  { name: "Elena R.", city: "London, UK" },
  { name: "Julian T.", city: "Melbourne, AU" },
  { name: "Ruby M.", city: "Madison, WI" },
];

const ACTIONS = [
  { tag: "📖 Free 10-Pg Peek", verb: "opened the 10-page flipbook" },
  { tag: "📖 Free 10-Pg Peek", verb: "is reading the free sample" },
  { tag: "✨ Playbook Unlocked", verb: "grabbed the 5-ch. playbook" },
  { tag: "🔖 Saved Checklist", verb: "bookmarked the setup checklist" },
  { tag: "✨ Instant Download", verb: "unlocked the PDF + EPUB" },
];

export function PlaybookUrgencyToast({ ebook }: { ebook?: ToastEbookConfig | null }) {
  const pathname = usePathname();
  const isProductPage = pathname?.startsWith("/products/");
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [inSafeScrollZone, setInSafeScrollZone] = useState(false);
  const [idx, setIdx] = useState(0);

  const { current } = useNiche();
  const { accent, softBg, softBorder, softText } = current.theme;

  useEffect(() => {
    const checkScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight;
      const winH = window.innerHeight;
      setInSafeScrollZone(y > 380 && y + winH < docH - 360);
    };
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  useEffect(() => {
    if (!ebook?.gumroadUrl || !ebook?.title) return;
    try {
      if (sessionStorage.getItem("kinfinds_toast_dismissed") === "1") {
        setDismissed(true);
        return;
      }
    } catch {
      // ignore
    }

    const order = READERS.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    let step = 0;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let cycleTimer: ReturnType<typeof setTimeout> | undefined;

    const showOnce = () => {
      if (step >= 6) return;
      setIdx(order[step % order.length]);
      step += 1;
      setVisible(true);
      hideTimer = setTimeout(() => {
        setVisible(false);
        if (step < 6) cycleTimer = setTimeout(showOnce, 12000);
      }, 9000);
    };

    const initialTimer = setTimeout(showOnce, 4000);
    return () => {
      clearTimeout(initialTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (cycleTimer) clearTimeout(cycleTimer);
    };
  }, [ebook]);

  if (dismissed || !visible || !inSafeScrollZone || !ebook?.gumroadUrl || !ebook?.title) {
    return null;
  }

  const reader = READERS[idx % READERS.length];
  const action = ACTIONS[idx % ACTIONS.length];

  const dismiss = () => {
    setDismissed(true);
    setVisible(false);
    try {
      sessionStorage.setItem("kinfinds_toast_dismissed", "1");
    } catch {
      // ignore
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      style={{ borderColor: softBorder }}
      className={`fixed ${isProductPage ? "bottom-20 sm:bottom-4" : "bottom-4"} left-4 right-16 sm:right-auto sm:max-w-[310px] z-30 bg-white/95 backdrop-blur-md text-stone-900 border-2 rounded-2xl shadow-xl transition`}
    >
      <a
        href={ebook.gumroadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 p-2.5 pr-8 group"
      >
        <img
          src={ebook.coverImage || "/images/playbook-cover.jpg"}
          alt={ebook.title}
          className="w-9 h-13 rounded-lg object-cover shrink-0 border border-stone-200"
        />
        <div className="flex-1 min-w-0">
          <span
            style={{ backgroundColor: softBg, color: softText }}
            className="inline-block text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-md"
          >
            {action.tag}
          </span>
          <p className="text-xs font-bold text-stone-900 leading-tight mt-0.5 truncate">
            {reader.name} ({reader.city})
          </p>
          <p className="text-[11px] text-stone-500 leading-tight truncate">
            {action.verb} ·{" "}
            <span style={{ color: accent }} className="font-bold underline">
              Peek free
            </span>
          </p>
        </div>
      </a>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notification"
        className="absolute top-1.5 right-1.5 text-stone-400 hover:text-stone-700 p-1 rounded-lg cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
