import "./globals.css";
import type { Metadata, Viewport } from "next";
import { BuyerStateProvider } from "../components/buyer-state";
import { publicPages } from "../lib/public-routes";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Script from "next/script";
import SiteAnalytics from "../components/site-analytics";
import JsonLd from "../components/json-ld";
import { absoluteUrl, logoPath, siteIndexable, siteUrl } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "IndoWoven",
  robots: { index: siteIndexable, follow: siteIndexable },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4a6741",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
  const analyticsId =
    siteIndexable && id && /^G-[A-Z0-9]+$/.test(id) ? id : undefined;
  return (
    <html lang="en">
      {analyticsId && (
        <Script id="ga4-initialize" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${analyticsId}', {
              send_page_view: false,
              allow_google_signals: false,
              page_location: window.location.origin,
              page_referrer: ''
            });`}
        </Script>
      )}
      <body className="flex min-h-screen flex-col text-gray-900 antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": absoluteUrl("/#organization"),
            name: "IndoWoven",
            url: siteUrl.href,
            logo: absoluteUrl(logoPath),
            description:
              "B2B private-label leather wallet manufacturing and export supply partner in India.",
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <BuyerStateProvider>
          <Navbar />
          <main id="main-content" className="flex-grow pt-16 md:pt-[74px]">
            {children}
          </main>
          <Footer />
        </BuyerStateProvider>
        {analyticsId && (
          <SiteAnalytics
            measurementId={analyticsId}
            publicPaths={publicPages().map(({ path }) => path)}
          />
        )}
      </body>
    </html>
  );
}
