import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { EditorialSplit } from "@/components/EditorialSplit";
import { CatalogSection } from "@/components/CatalogSection";

const ATELIER_PILLARS = [
  {
    eyebrow: "01 · AUTHENTICITY",
    title: "The Essence of Original Wool",
    body: "Sourced from northern looms and finished for crisp winter structure, breathability, and generational drape.",
  },
  {
    eyebrow: "02 · NATIONWIDE DISPATCH",
    title: "Free Shipping Rs. 5,000+",
    body: "Complimentary Cash on Delivery across Pakistan on orders above Rs. 5,000, or Rs. 250 flat nationwide.",
  },
  {
    eyebrow: "03 · DIRECT CONCIERGE",
    title: "WhatsApp Order Desk",
    body: "Instant sizing guidance and invoice confirmation directly on WhatsApp at 0343-5232322 (@khananaofficial2.0).",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EditorialSplit />
      <CatalogSection />

      {/* Architectural Heritage Pillars */}
      <section
        aria-label="Khanana Brand Standards"
        className="border-t border-hairline bg-stone"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
          {ATELIER_PILLARS.map((pillar) => (
            <div key={pillar.eyebrow} className="px-6 py-10 lg:px-10 lg:py-14">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                {pillar.eyebrow}
              </p>
              <h2 className="mt-2.5 font-serif text-xl font-normal text-ink">
                {pillar.title}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-muted">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
