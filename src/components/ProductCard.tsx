"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart } from "lucide-react";
import { Product } from "@/types/product";
import { formatPkr } from "@/lib/format";
import { useCartStore, useHydrated } from "@/store/useCartStore";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hydrated = useHydrated();
  const wishlistIds = useCartStore((s) => s.wishlistIds);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const openQuickView = useCartStore((s) => s.openQuickView);

  const isSaved = hydrated && wishlistIds.includes(product.id);
  const [primaryImage, secondaryImage] = product.images;
  const imgPositionClass =
    product.category === "SHAWLS" ? "object-top" : "object-center";

  return (
    <article className="group flex flex-col">
      {/* Strict 3:4 Warm Stone Product Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none border border-hairline bg-stone">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover ${imgPositionClass} transition-opacity duration-500 group-hover:opacity-0`}
          />
          <Image
            src={secondaryImage}
            alt={`${product.name} — alternate detail view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover ${imgPositionClass} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
          />
        </Link>

        {/* Top-Left Monochrome Tag (Never yellow-gold) */}
        {product.badge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-none border border-hairline bg-canvas/95 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-ink">
            {product.badge}
          </span>
        )}

        {/* Top-Right Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isSaved}
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-none border border-hairline bg-canvas/95 text-ink transition-colors hover:border-ink"
        >
          <Heart
            className="h-3.5 w-3.5"
            strokeWidth={1.5}
            fill={isSaved ? "#111111" : "none"}
          />
        </button>

        {/* Quick View Bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-0 border-t border-hairline bg-canvas/95 transition-transform duration-300 lg:translate-y-full lg:group-hover:translate-y-0 lg:group-focus-within:translate-y-0">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-none text-[10px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-canvas"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="mt-3 flex flex-1 flex-col justify-between gap-1.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.1em] text-muted">
              <span
                className="inline-block h-2.5 w-2.5 rounded-none border border-hairline"
                style={{ backgroundColor: product.colorHex }}
                aria-hidden="true"
              />
              <span className="sr-only">{product.color}</span>
            </span>
          </div>

          <h3 className="mt-1 text-sm font-normal leading-snug text-ink">
            <Link
              href={`/products/${product.slug}`}
              className="hover:underline hover:underline-offset-4"
            >
              {product.name}
            </Link>
          </h3>
          <p lang="ur" dir="rtl" className="mt-0.5 text-right text-xs text-muted">
            {product.urduTitle}
          </p>
        </div>

        <div className="mt-1 flex items-baseline gap-2.5">
          <span className="tabular-nums text-xs font-medium tracking-[0.06em] text-ink">
            {formatPkr(product.pricePkr)}
          </span>
          {product.compareAtPkr && (
            <span className="tabular-nums text-[11px] text-muted line-through">
              {formatPkr(product.compareAtPkr)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
