import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/ui/json-ld";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted (OFL) so the static export builds offline. Never swap to next/font/google.
const inter = localFont({
  src: "./fonts/inter-var.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-var.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

// Wordmark only (Brand Guidelines v0.1: Archivo 125% width, Bold, uppercase).
const archivo = localFont({
  src: "./fonts/archivo-wdth-var.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
  preload: false,
});

const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  title: {
    default: "Oren | Recovery you can check.",
    template: "%s | Oren",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "recovery supplements",
    "chewable recovery tablets",
    "tart cherry extract",
    "magnesium bisglycinate",
    "KSM-66 ashwagandha",
    "L-glutamine",
    "sports nutrition",
    "India",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Oren | Recovery you can check.",
    description: siteConfig.description,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Oren recovery supplements" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oren | Recovery you can check.",
    description: siteConfig.description,
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  areaServed: { "@type": "Country", name: siteConfig.market },
  email: siteConfig.email,
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "en",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${archivo.variable}`}>
      <body>
        <CartProvider>
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[200] -translate-y-24 bg-white px-4 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-lg transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <SiteHeader />
          {children}
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
        <JsonLd data={[organization, website]} />
      </body>
    </html>
  );
}
