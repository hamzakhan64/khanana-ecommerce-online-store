"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { formatPkr } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";
import { ProductPurchaseControls } from "@/components/ProductPurchaseControls";
import { Product } from "@/types/product";

function QuickViewContent({
  product,
  onClose,
  onAddedToBag,
}: {
  product: Product;
  onClose: () => void;
  onAddedToBag: () => void;
}) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        autoFocus
        className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-none border border-hairline bg-canvas text-ink transition-colors hover:border-ink"
      >
        <X className="h-4 w-4" strokeWidth={1.5} />
      </button>

      {/* Left: 3:4 Image Preview */}
      <div className="bg-stone p-4 sm:p-6">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none border border-hairline bg-stone">
          <Image
            src={product.images[activeImgIdx] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 90vw, 440px"
            className="object-cover object-center"
          />
        </div>

        {product.images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {product.images.map((imgSrc, idx) => (
              <button
                key={imgSrc}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`View image ${idx + 1}`}
                className={`relative aspect-[3/4] w-14 overflow-hidden rounded-none border ${
                  activeImgIdx === idx
                    ? "border-ink"
                    : "border-hairline opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgSrc}
                  alt=""
                  fill
                  sizes="60px"
                  className="object-cover object-center"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Details & Purchase Controls */}
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
              {product.category}
            </span>
            <span className="text-muted">·</span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
              {product.sku}
            </span>
          </div>

          <h1
            id="quickview-title"
            className="mt-2 font-serif text-2xl font-normal leading-snug text-ink"
          >
            {product.name}
          </h1>
          <p lang="ur" dir="rtl" className="mt-1 text-right text-sm text-muted">
            {product.urduTitle}
          </p>

          <div className="mt-4 flex items-baseline gap-3 border-b border-hairline pb-4">
            <span className="tabular-nums text-lg font-medium text-ink">
              {formatPkr(product.pricePkr)}
            </span>
            {product.compareAtPkr && (
              <span className="tabular-nums text-xs text-muted line-through">
                {formatPkr(product.compareAtPkr)}
              </span>
            )}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-5">
            <ProductPurchaseControls
              key={product.id}
              product={product}
              onAddedToBag={onAddedToBag}
            />
          </div>
        </div>

        <div className="mt-6 border-t border-hairline pt-4">
          <Link
            href={`/products/${product.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink hover:underline hover:underline-offset-4"
          >
            <span>View Full Product Details</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef<boolean>(false);

  const product = useCartStore((s) => s.quickViewProduct);
  const closeQuickView = useCartStore((s) => s.closeQuickView);
  const openBag = useCartStore((s) => s.openBag);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  const isPointerOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quickview-title"
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        closeQuickView();
      }}
      onClose={() => closeQuickView()}
      onPointerDown={(e) => {
        pointerDownOutsideRef.current = isPointerOutside(e);
      }}
      onPointerUp={(e) => {
        if (pointerDownOutsideRef.current && isPointerOutside(e)) {
          closeQuickView();
        }
        pointerDownOutsideRef.current = false;
      }}
      className="m-auto w-[min(920px,calc(100vw-24px))] max-h-[90svh] overflow-y-auto rounded-none border border-ink bg-canvas p-0 text-ink shadow-none"
    >
      {product && (
        <QuickViewContent
          key={product.id}
          product={product}
          onClose={closeQuickView}
          onAddedToBag={() => {
            closeQuickView();
            openBag();
          }}
        />
      )}
    </dialog>
  );
}
