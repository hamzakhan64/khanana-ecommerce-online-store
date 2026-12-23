"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { getAllProducts } from "@/data/products";
import { formatPkr } from "@/lib/format";
import { useCartStore } from "@/store/useCartStore";

export function SearchOverlay() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef(false);
  const [query, setQuery] = useState("");

  const isSearchOpen = useCartStore((s) => s.isSearchOpen);
  const closeSearch = useCartStore((s) => s.closeSearch);
  const openQuickView = useCartStore((s) => s.openQuickView);

  const allProducts = useMemo(() => getAllProducts(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isSearchOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      setQuery("");
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts;
    return allProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.urduTitle.includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [allProducts, query]);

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
      aria-labelledby="search-overlay-title"
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        closeSearch();
      }}
      onClose={() => closeSearch()}
      onPointerDown={(e) => {
        pointerDownOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pointerDownOutsideRef.current && isOutside(e)) closeSearch();
        pointerDownOutsideRef.current = false;
      }}
      className="fixed inset-x-0 top-0 m-0 w-full max-w-none max-h-[85svh] overflow-y-auto rounded-none border-b border-ink bg-canvas p-0 text-ink shadow-none"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 border-b border-ink pb-4">
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
            <label htmlFor="storefront-search" id="search-overlay-title" className="sr-only">
              Search Khanana catalog
            </label>
            <input
              id="storefront-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH SHAWLS, PESHAWARI CHAPPAL, BLAZER, OUD..."
              autoFocus
              className="w-full rounded-none bg-transparent text-xs uppercase tracking-[0.16em] text-ink placeholder:text-muted focus:outline-none sm:text-sm"
            />
          </div>
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-hairline text-ink hover:border-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
            {query.trim()
              ? `${results.length} MATCHING PIECE${results.length === 1 ? "" : "S"}`
              : "ALL HERITAGE PIECES"}
          </p>

          {results.length === 0 ? (
            <div className="mt-6 border border-hairline bg-stone px-6 py-10 text-center">
              <p className="font-serif text-xl text-ink">
                No pieces found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-muted">
                Try searching Shawl, Chappal, Loafer, Blazer, Hoodie, or Oud.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col border border-hairline bg-canvas p-2.5 transition-colors hover:border-ink"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeSearch}
                    className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-stone"
                  >
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 45vw, 240px"
                      className="object-cover object-center"
                    />
                  </Link>
                  <div className="mt-2.5 flex flex-1 flex-col justify-between gap-2">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.18em] text-muted">
                        {item.category}
                      </p>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeSearch}
                        className="mt-0.5 block text-xs font-medium text-ink hover:underline hover:underline-offset-4"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="tabular-nums text-xs text-ink">
                        {formatPkr(item.pricePkr)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          closeSearch();
                          openQuickView(item);
                        }}
                        className="text-[9px] font-medium uppercase tracking-[0.16em] text-muted underline underline-offset-4 hover:text-ink"
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
