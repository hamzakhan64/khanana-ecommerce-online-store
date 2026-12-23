"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { CategoryFilter } from "@/types/product";

interface EditorialTile {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  category: CategoryFilter;
  image: string;
  alt: string;
  positionClass?: string;
}

const TILES: EditorialTile[] = [
  {
    eyebrow: "EDIT 01 · NORTHERN LOOMS",
    title: "Original Wool Shawls",
    subtitle: "2.5-meter hand-loomed winter drapes in Royal Maroon, Chocolate, and Ivory.",
    cta: "Shop Shawls",
    category: "SHAWLS",
    image: "/images/WhatsApp Image 2026-12-05 at 12.48.06 PM (2).jpeg",
    alt: "Models wearing Khanana Heritage Wool Shawls against sandstone arches",
    positionClass: "object-top",
  },
  {
    eyebrow: "EDIT 02 · PESHAWAR COBBLERS",
    title: "Handcrafted Suede Footwear",
    subtitle: "Tan suede Peshawari chappals and charcoal slip-on loafers built on stitched soles.",
    cta: "Shop Footwear",
    category: "FOOTWEAR",
    image: "/images/isolated/chappal-tan-1.jpg",
    alt: "Handcrafted Tan Suede Peshawari Chappal with Khanana signature bag",
    positionClass: "object-center",
  },
];

export function EditorialSplit() {
  const setActiveCategory = useCartStore((s) => s.setActiveCategory);

  const handleSelect = (category: CategoryFilter) => {
    setActiveCategory(category);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section aria-label="Editorial Highlights" className="border-b border-hairline bg-canvas">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-2 md:divide-x md:divide-hairline">
        {TILES.map((tile) => (
          <article
            key={tile.category}
            className="group relative flex flex-col justify-between bg-stone"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone sm:aspect-[5/6]">
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`object-cover ${tile.positionClass ?? "object-center"} transition-transform duration-700 group-hover:scale-[1.03]`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8 lg:p-10">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
                  {tile.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight sm:text-3xl">
                  {tile.title}
                </h2>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-white/85 sm:text-sm">
                  {tile.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelect(tile.category)}
                  className="mt-5 inline-flex h-10 items-center gap-2 rounded-none border border-white bg-white px-5 text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-transparent hover:text-white"
                >
                  <span>{tile.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
