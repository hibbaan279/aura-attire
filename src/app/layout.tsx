import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import IntroVideoOverlay from "@/components/IntroVideoOverlay";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { AuthProvider } from "@/context/AuthContext";
import { ProductProvider } from "@/context/ProductContext";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#080808",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://auraattire.com"),
  title: "Aura Attire | Premium Luxury Streetwear — Wear Your Aura",
  description:
    "Aura Attire - Exclusive luxury streetwear drops, oversized t-shirts, graphic tees, and modern fashion designed for high aura. Pan-India fast delivery.",
  keywords: [
    "Aura Attire",
    "Luxury Streetwear",
    "Oversized T-Shirts",
    "Indian Streetwear Brand",
    "Wear Your Aura",
    "Graphic Tees India",
  ],
  authors: [{ name: "Aura Attire" }],
  openGraph: {
    title: "Aura Attire | Premium Luxury Streetwear",
    description: "Confidence is silent, style is eternal, aura is everything.",
    url: "https://auraattire.com",
    siteName: "Aura Attire",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Aura Attire Luxury Monogram Logo",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden">
      <body className="min-h-screen w-full overflow-x-hidden flex flex-col bg-[#080808] text-[#F5F1E8] antialiased selection:bg-[#D4AF67] selection:text-[#080808]">
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <WishlistProvider>
                <IntroVideoOverlay />
                <AnnouncementBar />
                <Navbar />
                <main className="flex-grow">{children}</main>
                <Footer />
              </WishlistProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
