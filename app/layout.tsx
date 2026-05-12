import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToastProvider from "@/components/ToastProvider";

// Luxury Typography - Inter for body, Playfair Display for hero
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "LuxeStore - Premium E-commerce Experience",
    template: "%s | LuxeStore"
  },
  description: "Discover our curated collection of premium products. Luxury minimalism meets exceptional quality. Free shipping over $100.",
  keywords: ["luxury", "premium", "e-commerce", "fashion", "accessories", "watches", "jewelry", "designer"],
  authors: [{ name: "LuxeStore" }],
  creator: "LuxeStore",
  publisher: "LuxeStore",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "LuxeStore",
    title: "LuxeStore - Premium E-commerce Experience",
    description: "Discover our curated collection of premium products",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeStore - Premium E-commerce Experience",
    description: "Discover our curated collection of premium products",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "LuxeStore",
    "description": "Premium e-commerce store offering luxury products",
    "url": "https://luxestore.vercel.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://luxestore.vercel.app/products?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-off-white text-charcoal">
        <ToastProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
