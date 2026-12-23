"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/types/product";
import { formatPkr } from "@/lib/format";
import { ProductPurchaseControls } from "@/components/ProductPurchaseControls";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted"
      >
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
        <Link href="/#catalog" className="hover:text-ink">
          {product.category}
        </Link>
        <ChevronRight className="h-3 w-3" strokeWidth={1.5} />
        <span className="text-ink">{product.name}</span>
      </nav>

      {/* Main 2-Column PDP */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Gallery (7 cols) */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[80px_1fr]">
            {/* Vertical Thumbnail Strip */}
            <div className="order-2 flex gap-2.5 sm:order-1 sm:flex-col">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`Select gallery frame ${idx + 1}`}
                  className={`relative aspect-[3/4] w-16 overflow-hidden rounded-none border bg-stone sm:w-full ${
                    selectedImage === idx
                      ? "border-ink"
                      : "border-hairline opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover object-center"
                  />
                </button>
              ))}
            </div>

            {/* Active 3:4 Frame */}
            <div className="order-1 relative aspect-[3/4] w-full overflow-hidden rounded-none border border-hairline bg-stone sm:order-2">
              <Image
                src={product.images[selectedImage] ?? product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-center"
              />
              {product.badge && (
                <span className="absolute left-3 top-3 rounded-none border border-hairline bg-canvas/95 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-ink">
                  {product.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Editorial Spec & Purchase Box (5 cols) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                {product.category}
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl font-normal leading-tight text-ink sm:text-4xl">
              {product.name}
            </h1>
            <p lang="ur" dir="rtl" className="mt-1.5 text-right text-base text-muted">
              {product.urduTitle}
            </p>

            <div className="mt-5 flex items-baseline gap-3 border-b border-hairline pb-5">
              <span className="tabular-nums text-xl font-medium text-ink">
                {formatPkr(product.pricePkr)}
              </span>
              {product.compareAtPkr && (
                <span className="tabular-nums text-sm text-muted line-through">
                  {formatPkr(product.compareAtPkr)}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted">
                <span
                  className="inline-block h-3 w-3 rounded-none border border-hairline"
                  style={{ backgroundColor: product.colorHex }}
                  aria-hidden="true"
                />
                {product.color}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            <div className="mt-7">
              <ProductPurchaseControls key={product.id} product={product} />
            </div>

            {/* Shipping & Authenticity Guarantees */}
            <div className="mt-7 divide-y divide-hairline border border-hairline bg-stone">
              <div className="flex items-start gap-3 p-4">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-ink" strokeWidth={1.5} />
                <div className="text-xs leading-relaxed">
                  <p className="font-medium uppercase tracking-[0.14em] text-ink">
                    Nationwide COD Delivery
                  </p>
                  <p className="mt-0.5 text-muted">
                    Complimentary shipping on orders Rs. 5,000+ (Rs. 250 flat
                    delivery fee under Rs. 5,000).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" strokeWidth={1.5} />
                <div className="text-xs leading-relaxed">
                  <p className="font-medium uppercase tracking-[0.14em] text-ink">
                    Craftsmanship &amp; Care
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-muted">
                    {product.fabricCare.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-20 border-t border-hairline pt-12"
        >
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                COMPLETE THE SILHOUETTE
              </p>
              <h2
                id="related-heading"
                className="mt-1.5 font-serif text-2xl font-normal text-ink sm:text-3xl"
              >
                You May Also Consider
              </h2>
            </div>
            <Link
              href="/#catalog"
              className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink underline underline-offset-4"
            >
              View All
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
