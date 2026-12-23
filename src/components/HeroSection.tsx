"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export function HeroSection() {
  const setActiveCategory = useCartStore((s) => s.setActiveCategory);

  const scrollToCatalog = (category?: "ALL" | "SHAWLS") => {
    if (category) setActiveCategory(category);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Khanana Winter Heritage Campaign"
      className="relative w-full overflow-hidden border-b border-hairline bg-stone"
    >
      <div className="relative min-h-[70vh] w-full sm:min-h-[76vh] lg:min-h-[82vh]">
        {/* LAMA-inspired 3-column editorial campaign grid matching portrait lookbook frames */}
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3">
          <div className="relative hidden h-full w-full overflow-hidden md:block">
            <Image
              src="/images/WhatsApp Image 2026-12-05 at 12.48.06 PM.jpeg"
              alt="Khanana Royal Maroon Heritage Wool Shawl campaign look"
              fill
              priority
              sizes="33vw"
              className="object-cover object-top"
            />
          </div>
          <div className="relative h-full w-full overflow-hidden md:border-x md:border-white/20">
            <Image
              src="/images/WhatsApp Image 2026-12-05 at 12.48.02 PM (2).jpeg"
              alt="Khanana | خانانہ Flagship Showroom interior with circular gold emblem"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 34vw"
              className="object-cover object-center"
            />
          </div>
          <div className="relative hidden h-full w-full overflow-hidden md:block">
            <Image
              src="/images/WhatsApp Image 2026-12-05 at 12.48.04 PM (1).jpeg"
              alt="Khanana Ivory Cream Classic Wool Shawl lookbook"
              fill
              priority
              sizes="33vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Subtle bottom-left architectural gradient for crisp editorial contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10"
        />

        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-[1440px] flex-col justify-end px-4 pb-12 pt-24 sm:min-h-[76vh] sm:px-6 sm:pb-16 lg:min-h-[82vh] lg:px-10 lg:pb-20">
          <div className="max-w-xl text-canvas">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/85 sm:text-[11px]">
              WINTER HERITAGE CAMPAIGN · @KHANANAOFFICIAL2.0
            </p>
            <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              The Essence of Original Wool
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
              <span lang="ur" dir="rtl" className="mr-2 font-serif text-base">
                خانانہ — اصلی اون کی پہچان
              </span>
              <span className="text-white/60">·</span> Hand-loomed northern wool
              shawls, Peshawar-lasted suede, and disciplined winter tailoring.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCatalog("ALL")}
                className="inline-flex h-12 items-center gap-3 rounded-none border border-white bg-white px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-transparent hover:text-white"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollToCatalog("SHAWLS")}
                className="inline-flex h-12 items-center rounded-none border border-white/70 bg-black/35 px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-ink"
              >
                Shop Heritage Shawls
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
