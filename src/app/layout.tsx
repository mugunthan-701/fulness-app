import type { Metadata } from "next";
import { DM_Sans, Playfair_Display, Caveat } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fulness — India's 1st Clean-Label Herb Mayonnaise",
  description:
    "100% clean-label herb mayo made with real herbs, cold-pressed oils & free-range eggs. Zero preservatives. Every ingredient declared, proudly, upfront.",
  keywords: [
    "herb mayo",
    "clean label mayonnaise",
    "healthy mayo",
    "fulness",
    "natural herbs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${playfair.variable} ${caveat.variable} antialiased bg-[var(--bg-dark)] text-[var(--bg-cream)]`}
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
