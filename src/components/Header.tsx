"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { BrandEmblem } from "@/components/BrandEmblem";
import { useCartStore, useHydrated } from "@/store/useCartStore";
import { CategoryFilter } from "@/types/product";

const NAV_ITEMS: { label: string; category: CategoryFilter }[] = [
  { label: "ALL", category: "ALL" },
  { label: "SHAWLS", category: "SHAWLS" },
  { label: "FOOTWEAR", category: "FOOTWEAR" },
  { label: "OUTERWEAR", category: "OUTERWEAR" },
  { label: "FRAGRANCES", category: "FRAGRANCES & ACCESSORIES" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const hydrated = useHydrated();

  const items = useCartStore((s) => s.items);
  const wishlistIds = useCartStore((s) => s.wishlistIds);
  const activeCategory = useCartStore((s) => s.activeCategory);
  const setActiveCategory = useCartStore((s) => s.setActiveCategory);
  const openBag = useCartStore((s) => s.openBag);
  const openWishlist = useCartStore((s) => s.openWishlist);
  const openSearch = useCartStore((s) => s.openSearch);

  const totalBagCount = hydrated
    ? items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;
  const totalWishlistCount = hydrated ? wishlistIds.length : 0;

  const handleCategoryClick = (category: CategoryFilter) => {
    setActiveCategory(category);
    if (mobileDialogRef.current?.open) {
      mobileDialogRef.current.close();
    }
    if (pathname !== "/") {
      router.push("/#catalog");
      return;
    }
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openMobileMenu = () => {
    mobileDialogRef.current?.showModal();
  };

  const closeMobileMenu = () => {
    mobileDialogRef.current?.close();
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="bg-ink text-canvas border-b border-ink">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em]">
          <span>
            FREE NATIONWIDE SHIPPING ABOVE RS. 5,000 · CASH ON DELIVERY ACROSS PAKISTAN
          </span>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:px-10">
          {/* Left: Desktop Category Links / Mobile Menu Trigger */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-transparent text-ink transition-colors hover:border-hairline lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <nav aria-label="Primary categories" className="hidden items-center gap-6 lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === "/" && activeCategory === item.category;
                return (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() => handleCategoryClick(item.category)}
                    className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? "text-ink after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-ink"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Center: Circular Khanana | خانانہ Emblem + Wordmark */}
          <Link
            href="/"
            onClick={() => setActiveCategory("ALL")}
            className="group flex items-center gap-2.5 px-2 py-1"
            aria-label="Khanana Home"
          >
            <BrandEmblem size="sm" />
            <div className="hidden flex-col sm:flex">
              <span className="font-serif text-[15px] leading-none tracking-[0.06em] text-ink">
                KHANANA <span className="text-muted font-normal">|</span>{" "}
                <span lang="ur" dir="rtl" className="font-serif">
                  خانانہ
                </span>
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.22em] text-muted">
                Est. Heritage Menswear
              </span>
            </div>
          </Link>

          {/* Right: Search, Wishlist, Shopping Bag */}
          <div className="flex items-center justify-end gap-1 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search catalog"
              className="inline-flex h-10 items-center gap-2 rounded-none px-2.5 text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-stone"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden md:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open wishlist (${totalWishlistCount} saved)`}
              className="relative inline-flex h-10 items-center gap-1.5 rounded-none px-2.5 text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-stone"
            >
              <Heart className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden md:inline">Saved</span>
              {totalWishlistCount > 0 && (
                <span className="tabular-nums text-[10px] font-semibold text-ink">
                  ({totalWishlistCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Open shopping bag (${totalBagCount} items)`}
              className="relative inline-flex h-10 items-center gap-1.5 rounded-none border border-ink bg-ink px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-canvas transition-colors hover:bg-canvas hover:text-ink"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums text-[11px]">({totalBagCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={mobileDialogRef}
        aria-label="Mobile navigation"
        closedby="any"
        onClick={(e) => {
          if (e.target === mobileDialogRef.current) {
            closeMobileMenu();
          }
        }}
        className="fixed inset-y-0 left-0 m-0 h-full max-h-none w-[min(320px,86vw)] max-w-none rounded-none border-r border-hairline bg-canvas p-0 text-ink"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <div className="flex items-center gap-2.5">
                <BrandEmblem size="sm" />
                <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                  Khanana | خانانہ
                </span>
              </div>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-hairline text-ink hover:border-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile categories" className="flex flex-col divide-y divide-hairline">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleCategoryClick(item.category)}
                  className="flex items-center justify-between px-5 py-4 text-left text-[12px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-stone"
                >
                  <span>{item.label}</span>
                  <span className="text-muted">→</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="border-t border-hairline bg-stone p-5 text-[11px] tracking-[0.12em] text-muted">
            <p className="uppercase text-ink font-medium">WhatsApp Concierge</p>
            <a
              href="https://wa.me/923435232322"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block underline underline-offset-4 text-ink"
            >
              0343-5232322
            </a>
            <p className="mt-2 text-[10px] uppercase tracking-[0.16em]">
              @khananaofficial2.0
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
