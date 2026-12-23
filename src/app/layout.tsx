import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { QuickViewModal } from "@/components/QuickViewModal";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { BagDrawer } from "@/components/BagDrawer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khanana | خانانہ — The Essence of Original Wool",
  description:
    "Pakistani menswear & heritage house (@khananaofficial2.0) crafting original northern wool shawls, handcrafted Peshawari footwear, tailored winter outerwear, and royal oud attars.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {/* Global Top-Layer Modals & Slide-Over Drawers */}
        <SearchOverlay />
        <QuickViewModal />
        <WishlistDrawer />
        <BagDrawer />
      </body>
    </html>
  );
}
