"use client";

import React, { useState } from "react";
import { Check, Heart, MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { Product } from "@/types/product";
import { formatPkr } from "@/lib/format";
import { buildExpressOrderUrl } from "@/lib/whatsapp";
import { useCartStore, useHydrated } from "@/store/useCartStore";

interface ProductPurchaseControlsProps {
  product: Product;
  onAddedToBag?: () => void;
}

export function ProductPurchaseControls({
  product,
  onAddedToBag,
}: ProductPurchaseControlsProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const hydrated = useHydrated();

  const addItem = useCartStore((s) => s.addItem);
  const openBag = useCartStore((s) => s.openBag);
  const wishlistIds = useCartStore((s) => s.wishlistIds);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);

  const isSaved = hydrated && wishlistIds.includes(product.id);

  const handleAddToBag = () => {
    addItem(product, selectedSize, quantity);
    setJustAdded(true);
    if (onAddedToBag) {
      onAddedToBag();
    } else {
      setTimeout(() => setJustAdded(false), 2200);
    }
  };

  const whatsappUrl = buildExpressOrderUrl({
    product,
    selectedSize,
    quantity,
  });

  return (
    <div className="space-y-5">
      {/* Size Selection */}
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink">
            Select Size
          </span>
          <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
            {selectedSize}
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label="Product size">
          {product.sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedSize(size)}
                className={`min-w-[3.25rem] rounded-none border px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-hairline bg-canvas text-ink hover:border-ink"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity Stepper */}
      <div className="flex items-center justify-between border-y border-hairline py-3.5">
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink">
          Quantity
        </span>
        <div className="inline-flex items-center border border-hairline">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex h-9 w-9 items-center justify-center rounded-none text-ink transition-colors hover:bg-stone"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
          <span className="tabular-nums inline-flex h-9 min-w-[2.5rem] items-center justify-center border-x border-hairline px-2 text-xs font-medium text-ink">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
            className="inline-flex h-9 w-9 items-center justify-center rounded-none text-ink transition-colors hover:bg-stone"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={handleAddToBag}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-none border border-ink bg-ink px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-canvas hover:text-ink"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" strokeWidth={1.5} />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  Add to Bag · {formatPkr(product.pricePkr * quantity)}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
            aria-pressed={isSaved}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-none border border-hairline bg-canvas text-ink transition-colors hover:border-ink"
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.5}
              fill={isSaved ? "#111111" : "none"}
            />
          </button>
        </div>

        {/* Express Single-Item Order on WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-none border border-ink bg-canvas px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-stone"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          <span>Order on WhatsApp</span>
        </a>

        {justAdded && (
          <button
            type="button"
            onClick={openBag}
            className="w-full py-1.5 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-ink underline underline-offset-4"
          >
            View Shopping Bag &amp; Checkout →
          </button>
        )}
      </div>
    </div>
  );
}
