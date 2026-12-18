import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fragment_Mono, Sora, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/layout/JsonLd";
import { VideoModalProvider } from "@/components/motion/VideoModal";
import { RevealObserver } from "@/components/motion/Reveal";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { THEME_SCRIPT } from "@/components/layout/ThemeToggle";
import { SITE_URL, site } from "@/content/site";
import { orgJsonLd, websiteJsonLd } from "@/lib/seo";

// RCN North America's own typefaces, as on the live rcnnorthamerica.com: Sora for headings,
// Source Sans 3 for text. (To use the AAO pairing instead, swap these for Cormorant Garamond +
// Manrope and point --font-display/--font-sans at them in globals.css.)
const display = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});

// Mono for small labels and "( links )", the editorial detail borrowed from 2819.
const mono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono-face",
  display: "swap",
});

const text = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-text-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} | Remnant Christian Network`, template: `%s | ${site.name}` },
  description: `${site.tagline} ${site.intro} Find an apostolic church near you: 13 branches across the United States and Canada.`,
  applicationName: site.name,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/brand/icon.svg", type: "image/svg+xml" },
      { url: "/brand/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: { siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#141210" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {/* Before first paint: mark JS (reveal animations run only with it; without it everything is
            simply visible) and apply the saved or system light/dark theme, so nothing flashes. */}
        <Script id="js-class" strategy="beforeInteractive">{THEME_SCRIPT}</Script>
        <JsonLd data={[orgJsonLd, websiteJsonLd]} />
        <VideoModalProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </VideoModalProvider>
        <RevealObserver />
        <SmoothScroll />
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
