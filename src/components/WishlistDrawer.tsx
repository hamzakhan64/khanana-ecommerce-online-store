"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { getAllProducts } from "@/data/products";
import { formatPkr } from "@/lib/format";
import { useCartStore, useHydrated } from "@/store/useCartStore";

export function WishlistDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef(false);
  const hydrated = useHydrated();
  const [sizeSelection, setSizeSelection] = useState<Record<string, string>>({});

  const isWishlistOpen = useCartStore((s) => s.isWishlistOpen);
  const closeWishlist = useCartStore((s) => s.closeWishlist);
  const wishlistIds = useCartStore((s) => s.wishlistIds);
  const removeFromWishlist = useCartStore((s) => s.removeFromWishlist);
  const addItem = useCartStore((s) => s.addItem);
  const openBag = useCartStore((s) => s.openBag);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isWishlistOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isWishlistOpen]);

  const savedProducts = useMemo(() => {
    if (!hydrated) return [];
    const all = getAllProducts();
    return wishlistIds
      .map((id) => all.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [hydrated, wishlistIds]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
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
      aria-labelledby="wishlist-drawer-title"
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        closeWishlist();
      }}
      onClose={() => closeWishlist()}
      onPointerDown={(e) => {
        pointerDownOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pointerDownOutsideRef.current && isOutside(e)) closeWishlist();
        pointerDownOutsideRef.current = false;
      }}
      className="fixed inset-y-0 right-0 ml-auto mr-0 my-0 h-full max-h-none w-[min(440px,92vw)] max-w-none rounded-none border-l border-ink bg-canvas p-0 text-ink shadow-none"
    >
      <div className="flex h-full flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <div>
            <h1
              id="wishlist-drawer-title"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink"
            >
              Saved Pieces ({savedProducts.length})
            </h1>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">
              Khanana Personal Archive
            </p>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            aria-label="Close wishlist"
            autoFocus
            className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-hairline text-ink hover:border-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center border border-hairline bg-stone px-6 py-12 text-center">
              <Heart className="h-6 w-6 text-muted" strokeWidth={1.25} />
              <p className="mt-4 font-serif text-xl text-ink">
                Your Wishlist is Empty
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                Save wool shawls, Peshawari chappals, or winter outerwear to
                compare and order via WhatsApp later.
              </p>
              <button
                type="button"
                onClick={closeWishlist}
                className="mt-6 inline-flex h-11 items-center rounded-none border border-ink bg-ink px-6 text-[10px] font-medium uppercase tracking-[0.2em] text-canvas hover:bg-canvas hover:text-ink"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {savedProducts.map((product) => {
                const chosenSize =
                  sizeSelection[product.id] ?? product.sizes[0];
                return (
                  <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={closeWishlist}
                      className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-none border border-hairline bg-stone"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="object-cover object-center"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeWishlist}
                            className="text-xs font-medium leading-snug text-ink hover:underline hover:underline-offset-4"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="p-1 text-muted hover:text-ink"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="tabular-nums mt-1 text-xs text-muted">
                          {formatPkr(product.pricePkr)}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        {product.sizes.length > 1 ? (
                          <select
                            aria-label={`Size for ${product.name}`}
                            value={chosenSize}
                            onChange={(e) =>
                              setSizeSelection((prev) => ({
                                ...prev,
                                [product.id]: e.target.value,
                              }))
                            }
                            className="h-9 rounded-none border border-hairline bg-canvas px-2 text-[10px] uppercase tracking-[0.14em] text-ink focus:border-ink focus:outline-none"
                          >
                            {product.sizes.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="border border-hairline bg-stone px-2.5 py-2 text-[10px] uppercase tracking-[0.14em] text-muted">
                            {chosenSize}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            addItem(product, chosenSize, 1);
                            removeFromWishlist(product.id);
                            closeWishlist();
                            openBag();
                          }}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-none border border-ink bg-ink px-3 text-[10px] font-medium uppercase tracking-[0.16em] text-canvas transition-colors hover:bg-canvas hover:text-ink"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Move to Bag</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
