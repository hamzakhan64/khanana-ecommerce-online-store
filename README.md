# Khanana Storefront

A responsive storefront for Khanana, built with Next.js App Router, React, TypeScript, and Tailwind CSS. Product browsing, search, quick view, wishlist, and shopping bag are client-side. Checkout hands the order details to WhatsApp for confirmation; this project does not process payments or save orders to a server.

## Requirements

- Node.js 20.9 or newer (Node.js 20, 22, and 24 are supported by the included CI workflow)
- npm 10 or newer

## Local development

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Quality checks and production

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` serves the most recent production build. The GitHub Actions workflow runs lint, type checking, and a production build on pushes and pull requests.

## Project layout

- `src/app/` — homepage, product route, global layout, and styles
- `src/components/` — storefront UI, overlays, and drawers
- `src/data/products.ts` — typed sample catalog and selectors
- `src/store/useCartStore.ts` — Zustand bag and wishlist state persisted in browser local storage
- `src/lib/` — price/shipping helpers and WhatsApp order URL builders
- `public/images/` — local product imagery

## Store behavior and deployment notes

- Shopping bag and wishlist are saved in the visitor's browser, not synced across devices.
- Checkout opens WhatsApp with a prepared COD request. Confirm the destination phone number in `src/lib/whatsapp.ts` before launch.
- Product information is seed data in `src/data/products.ts`; there is no database, inventory service, authentication, or payment gateway.
- Product imagery is local. The app currently uses Next.js font optimization with Google Fonts, so the first install/build needs network access to fetch those fonts.
- Shipping is free at Rs. 5,000 and above; below that, the configured delivery fee is Rs. 250.

## Compatibility

The app targets modern evergreen browsers supported by its installed Next.js version. It uses browser `localStorage` only in client-side state and includes hydration handling for server-rendered pages. Older browsers outside Next.js's supported baseline are not guaranteed.
