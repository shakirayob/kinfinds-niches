"use client";

import { useState } from "react";
import { useNiche } from "@/components/NicheContext";

export function ProductPhotoShowcase({
  whiteImage,
  roomImage,
  title,
  roomAlt,
  badge,
}: {
  whiteImage: string;
  roomImage?: string;
  title: string;
  roomAlt?: string;
  badge?: string;
}) {
  const [mode, setMode] = useState<"white" | "room">(whiteImage ? "white" : "room");
  const { current } = useNiche();
  const { accent, softBg, softBorder, softText } = current.theme;

  const showRoom = mode === "room" && Boolean(roomImage);
  const src = showRoom ? roomImage! : whiteImage;

  return (
    <div className="space-y-3">
      {roomImage && (
        <div className="inline-flex p-1 rounded-full bg-white border border-stone-200 shadow-2xs">
          <button
            type="button"
            onClick={() => setMode("white")}
            style={mode === "white" ? { backgroundColor: accent, color: "#FFFFFF" } : undefined}
            className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
              mode === "white" ? "" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Product View
          </button>
          <button
            type="button"
            onClick={() => setMode("room")}
            style={mode === "room" ? { backgroundColor: accent, color: "#FFFFFF" } : undefined}
            className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
              mode === "room" ? "" : "text-stone-600 hover:text-stone-900"
            }`}
          >
            In Real Room ✨
          </button>
        </div>
      )}

      <figure className="space-y-2">
        <div
          className={`relative rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-2xs aspect-square flex items-center justify-center ${
            showRoom ? "" : "p-6 sm:p-8"
          }`}
        >
          <img
            src={src}
            alt={showRoom && roomAlt ? roomAlt : title}
            className={
              showRoom
                ? "w-full h-full object-cover"
                : "max-h-full max-w-full object-contain"
            }
          />
          {badge && (
            <span
              style={{ backgroundColor: softBg, color: softText, borderColor: softBorder }}
              className="absolute top-3 left-3 border text-[11px] font-extrabold px-3 py-1 rounded-full"
            >
              {badge}
            </span>
          )}
        </div>
        <figcaption className="text-xs text-stone-500 leading-snug px-1">
          {showRoom
            ? `${title} — Styled in an everyday home setup`
            : `${title} — Official Amazon product reference`}
        </figcaption>
      </figure>
    </div>
  );
}
