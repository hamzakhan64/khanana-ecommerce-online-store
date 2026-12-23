# Khanana | خانانہ — Engineering & Brand Guidelines

## 1. Brand Identity
- **Brand Name**: Khanana | خانانہ (`@khananaofficial2.0`)
- **Tagline**: *The Essence of Original Wool*
- **Primary WhatsApp**: `03435232322` (`923435232322`)
- **Circular Brand Emblem**: `#14171A` circular badge containing `#E5B822` yellow-gold English script `"Khanana"`, Urdu/Pashto calligraphy `"خانانہ"`, and subtitle `"The Essence of Original Wool"`.

## 2. LAMA Retail Visual System (Non-Negotiable)
- **Strict 0px Geometry**: Every card, button, input, select, textarea, badge, modal, and slide-over drawer MUST use `rounded-none` (`0px` border-radius). Never apply rounded corners (`rounded-*`) to UI elements. (Only the circular brand emblem badge is circular.)
- **Color Tokens**:
  - Primary Page Canvas: `#FFFFFF`
  - Product Card Surface: `#F6F5F1` (warm stone)
  - Primary Ink: `#111111`
  - Secondary Ink: `#6E6E6E`
  - Hairline Borders: `#E5E5E5` (`1px`)
  - Emblem Accent: `#E5B822` — reserved **exclusively** for the Khanana brand logo/emblem. Never use `#E5B822` on buttons, badges, prices, or links.
- **Typography**:
  - Editorial Campaign Headlines: `Playfair Display` (`--font-playfair`)
  - UI, Navigation, Buttons & Metadata: `Inter` (`--font-inter`) with wide uppercase tracking (`0.14em`–`0.22em`) and `tabular-nums` for PKR prices.
- **Product Cards**: Strict `aspect-[3/4]` media frame on `#F6F5F1` background with secondary image opacity crossfade on hover.

## 3. Architecture & Data Boundaries
- **Frontend-Only Catalog Layer**: Keep all product seed data and query helpers inside `src/data/products.ts` typed via `src/types/product.ts` so a PostgreSQL/ORM repository can replace `products.ts` without refactoring UI components.
- **Client State**: Persist Shopping Bag and Wishlist in `localStorage` via `src/store/useCartStore.ts` (Zustand).
- **WhatsApp Conversion**: All WhatsApp URL formatting lives in `src/lib/whatsapp.ts` targeting `923435232322` (Express single-item orders and `#KHN-XXXX` multi-item COD invoice messages).
- **Shipping Threshold**: Free Nationwide Shipping at `Rs. 5,000` and above; `Rs. 250` flat delivery fee below `Rs. 5,000`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
