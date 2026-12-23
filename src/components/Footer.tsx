"use client";

import React from "react";
import Link from "next/link";
import { BrandEmblem } from "@/components/BrandEmblem";
import { KHANANA_WHATSAPP_DISPLAY, KHANANA_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { useCartStore } from "@/store/useCartStore";
import { CategoryFilter } from "@/types/product";

const FOOTER_CATEGORIES: { label: string; category: CategoryFilter }[] = [
  { label: "All Menswear", category: "ALL" },
  { label: "Original Wool Shawls", category: "SHAWLS" },
  { label: "Peshawari & Suede Footwear", category: "FOOTWEAR" },
  { label: "Tailored Outerwear", category: "OUTERWEAR" },
  { label: "Royal Oud & Accessories", category: "FRAGRANCES & ACCESSORIES" },
];

export function Footer() {
  const setActiveCategory = useCartStore((s) => s.setActiveCategory);

  const jumpToCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-hairline bg-canvas text-ink">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Heritage Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandEmblem size="md" />
              <div>
                <p className="font-serif text-lg tracking-wide text-ink">
                  Khanana <span className="text-muted">|</span>{" "}
                  <span lang="ur" dir="rtl">
                    خانانہ
                  </span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  The Essence of Original Wool
                </p>
              </div>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-muted">
              Pakistani heritage menswear crafting hand-loomed wool shawls,
              Peshawari footwear, structured winter tailoring, and artisanal oud
              attars with modern architectural restraint.
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
              @khananaofficial2.0
            </p>
          </div>

          {/* Collections */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Collections
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_CATEGORIES.map((entry) => (
                <li key={entry.category}>
                  <Link
                    href="/#catalog"
                    onClick={() => jumpToCategory(entry.category)}
                    className="text-xs text-muted transition-colors hover:text-ink"
                  >
                    {entry.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Care & COD */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Client Care &amp; Dispatch
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-muted">
              <li>Nationwide Cash on Delivery (Pakistan)</li>
              <li>Free Shipping on orders Rs. 5,000+</li>
              <li>Rs. 250 flat delivery under Rs. 5,000</li>
              <li>7-Day Unworn Size Exchange</li>
              <li>
                Direct WhatsApp:{" "}
                <a
                  href={`https://wa.me/${KHANANA_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4"
                >
                  {KHANANA_WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          {/* Studio & Showrooms */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Ateliers &amp; Showrooms
            </h2>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-muted">
              <div>
                <p className="font-medium uppercase tracking-[0.14em] text-ink">
                  Islamabad Studio
                </p>
                <p>F-7 Markaz, Jinnah Super Market, Islamabad</p>
              </div>
              <div>
                <p className="font-medium uppercase tracking-[0.14em] text-ink">
                  Peshawar Loom House
                </p>
                <p>University Road, Peshawar — Artisan Dispatch</p>
              </div>
              <p className="pt-1 text-[11px] uppercase tracking-[0.15em] text-ink">
                Mon–Sat · 11:00 AM – 9:00 PM PKT
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 text-[10px] uppercase tracking-[0.18em] text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} KHANANA | خانانہ. ALL RIGHTS RESERVED.</p>
          <p>PAKISTAN MENSWEAR &amp; HERITAGE WOOL HOUSE</p>
        </div>
      </div>
    </footer>
  );
}
