"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CartItem, CategoryFilter, Product } from "@/types/product";

const emptySubscribe = () => () => {};

/** SSR-safe client hydration check without triggering setState-in-effect. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface CartStoreState {
  items: CartItem[];
  wishlistIds: string[];
  activeCategory: CategoryFilter;
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;

  setActiveCategory: (category: CategoryFilter) => void;
  addItem: (product: Product, selectedSize: string, quantity?: number) => void;
  removeItem: (itemKey: string) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;

  openBag: () => void;
  closeBag: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [],
      wishlistIds: [],
      activeCategory: "ALL",
      isBagOpen: false,
      isWishlistOpen: false,
      isSearchOpen: false,
      quickViewProduct: null,

      setActiveCategory: (category) => set({ activeCategory: category }),

      addItem: (product, selectedSize, quantity = 1) => {
        const key = `${product.id}__${selectedSize}`;
        const addQty = Math.max(1, quantity);

        set((state) => {
          const existing = state.items.find((item) => item.key === key);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + addQty }
                  : item
              ),
            };
          }

          const newItem: CartItem = {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            urduTitle: product.urduTitle,
            category: product.category,
            selectedSize,
            pricePkr: product.pricePkr,
            image: product.images[0],
            color: product.color,
            quantity: addQty,
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (itemKey) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== itemKey),
        })),

      updateQuantity: (itemKey, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.key !== itemKey),
            };
          }
          return {
            items: state.items.map((item) =>
              item.key === itemKey ? { ...item, quantity } : item
            ),
          };
        }),

      clearCart: () => set({ items: [] }),

      toggleWishlist: (productId) =>
        set((state) => {
          const exists = state.wishlistIds.includes(productId);
          return {
            wishlistIds: exists
              ? state.wishlistIds.filter((id) => id !== productId)
              : [...state.wishlistIds, productId],
          };
        }),

      removeFromWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.filter((id) => id !== productId),
        })),

      openBag: () =>
        set({
          isBagOpen: true,
          isWishlistOpen: false,
          isSearchOpen: false,
          quickViewProduct: null,
        }),
      closeBag: () => set({ isBagOpen: false }),

      openWishlist: () =>
        set({
          isWishlistOpen: true,
          isBagOpen: false,
          isSearchOpen: false,
          quickViewProduct: null,
        }),
      closeWishlist: () => set({ isWishlistOpen: false }),

      openSearch: () =>
        set({
          isSearchOpen: true,
          isBagOpen: false,
          isWishlistOpen: false,
          quickViewProduct: null,
        }),
      closeSearch: () => set({ isSearchOpen: false }),

      openQuickView: (product) =>
        set({
          quickViewProduct: product,
          isBagOpen: false,
          isWishlistOpen: false,
          isSearchOpen: false,
        }),
      closeQuickView: () => set({ quickViewProduct: null }),
    }),
    {
      name: "khanana-store-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        wishlistIds: state.wishlistIds,
      }),
    }
  )
);
