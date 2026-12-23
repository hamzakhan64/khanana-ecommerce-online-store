"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, getAllProducts, getAvailableColors } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useCartStore } from "@/store/useCartStore";
import { PriceRangeFilter, SortOption } from "@/types/product";

const PRICE_RANGES: { value: PriceRangeFilter; label: string }[] = [
  { value: "ALL", label: "All Prices" },
  { value: "UNDER_10K", label: "Under Rs. 10,000" },
  { value: "10K_TO_20K", label: "Rs. 10,000 – Rs. 20,000" },
  { value: "ABOVE_20K", label: "Above Rs. 20,000" },
];

export function CatalogSection() {
  const activeCategory = useCartStore((s) => s.activeCategory);
  const setActiveCategory = useCartStore((s) => s.setActiveCategory);

  const [selectedColor, setSelectedColor] = useState<string>("ALL");
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>("ALL");
  const [sortBy, setSortBy] = useState<SortOption>("FEATURED");

  const allProducts = useMemo(() => getAllProducts(), []);
  const availableColors = useMemo(() => getAvailableColors(), []);

  const filteredProducts = useMemo(() => {
    const base = allProducts.filter((product) => {
      if (activeCategory !== "ALL" && product.category !== activeCategory) {
        return false;
      }
      if (selectedColor !== "ALL" && product.color !== selectedColor) {
        return false;
      }
      if (priceRange === "UNDER_10K" && product.pricePkr >= 10000) {
        return false;
      }
      if (
        priceRange === "10K_TO_20K" &&
        (product.pricePkr < 10000 || product.pricePkr > 20000)
      ) {
        return false;
      }
      if (priceRange === "ABOVE_20K" && product.pricePkr <= 20000) {
        return false;
      }
      return true;
    });

    if (sortBy === "PRICE_ASC") {
      return [...base].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortBy === "PRICE_DESC") {
      return [...base].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    return base;
  }, [allProducts, activeCategory, selectedColor, priceRange, sortBy]);

  const hasActiveFilters =
    activeCategory !== "ALL" ||
    selectedColor !== "ALL" ||
    priceRange !== "ALL" ||
    sortBy !== "FEATURED";

  const resetFilters = () => {
    setActiveCategory("ALL");
    setSelectedColor("ALL");
    setPriceRange("ALL");
    setSortBy("FEATURED");
  };

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20"
    >
      {/* Editorial Section Heading */}
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
            CURATED MENSWEAR ARCHIVE
          </p>
          <h2
            id="catalog-heading"
            className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl"
          >
            The Winter Collection
          </h2>
        </div>

        <p className="tabular-nums text-[11px] uppercase tracking-[0.18em] text-muted">
          SHOWING {filteredProducts.length} OF {allProducts.length} PIECES
        </p>
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Filter by product category"
        className="mt-6 flex flex-wrap items-center gap-2 border-b border-hairline pb-5"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-none border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors sm:text-[11px] ${
                isActive
                  ? "border-ink bg-ink text-canvas"
                  : "border-hairline bg-canvas text-ink hover:border-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Color, Price & Sort Controls */}
      <div className="mt-5 flex flex-col gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Color Swatch Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            Tone:
          </span>
          <button
            type="button"
            onClick={() => setSelectedColor("ALL")}
            className={`rounded-none border px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] ${
              selectedColor === "ALL"
                ? "border-ink bg-ink text-canvas"
                : "border-hairline text-muted hover:border-ink hover:text-ink"
            }`}
          >
            All
          </button>
          {availableColors.map(({ color, colorHex }) => {
            const isSelected = selectedColor === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() =>
                  setSelectedColor(isSelected ? "ALL" : color)
                }
                aria-pressed={isSelected}
                className={`inline-flex items-center gap-1.5 rounded-none border px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                  isSelected
                    ? "border-ink bg-stone text-ink font-medium"
                    : "border-hairline bg-canvas text-muted hover:border-ink hover:text-ink"
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-none border border-hairline"
                  style={{ backgroundColor: colorHex }}
                  aria-hidden="true"
                />
                <span>{color}</span>
              </button>
            );
          })}
        </div>

        {/* Price + Sort */}
        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="price-filter" className="sr-only">
            Filter by price
          </label>
          <select
            id="price-filter"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value as PriceRangeFilter)}
            className="h-9 rounded-none border border-hairline bg-canvas px-3 text-[11px] uppercase tracking-[0.14em] text-ink focus:border-ink focus:outline-none"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>

          <label htmlFor="sort-order" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-order"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-9 rounded-none border border-hairline bg-canvas px-3 text-[11px] uppercase tracking-[0.14em] text-ink focus:border-ink focus:outline-none"
          >
            <option value="FEATURED">Sort: Featured</option>
            <option value="PRICE_ASC">Price: Low to High</option>
            <option value="PRICE_DESC">Price: High to Low</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-9 items-center gap-1.5 rounded-none border border-hairline px-3 text-[10px] uppercase tracking-[0.16em] text-ink hover:border-ink"
            >
              <X className="h-3 w-3" strokeWidth={1.5} />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-14 border border-hairline bg-stone px-6 py-16 text-center">
          <p className="font-serif text-2xl text-ink">
            No pieces match this filter combination.
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.16em] text-muted">
            Reset filters to view all 8 Khanana heritage pieces.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex h-11 items-center rounded-none border border-ink bg-ink px-7 text-[11px] font-medium uppercase tracking-[0.2em] text-canvas hover:bg-canvas hover:text-ink"
          >
            Reset Catalog Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
