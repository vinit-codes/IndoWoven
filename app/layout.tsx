import "./globals.css";
import type { Metadata, Viewport } from "next";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export const metadata: Metadata = {
  title: "IndoWoven | Leather Wallet Manufacturer & Exporter from India",
  description:
    "Source private-label leather wallets from India with custom branding, flexible MOQ, sample approval, managed quality checks and worldwide export support.",
  keywords:
    "IndoWoven, leather wallet manufacturer India, leather wallet exporter India, private-label wallets, custom leather wallets, wholesale wallets, B2B leather goods",
  authors: [{ name: "IndoWoven" }],
  metadataBase: new URL("https://www.indowoven.in"),
  openGraph: {
    title: "IndoWoven | Leather Wallet Manufacturer & Exporter from India",
    description:
      "Private-label leather wallets for global brands, retailers and distributors—with custom branding, flexible MOQ and export support from India.",
    url: "https://www.indowoven.in",
    siteName: "IndoWoven",
    images: [
      {
        url: "/images/wallets/group/ChatGPT Image Sep 8, 2026, 12_36_29 PM.png",
        width: 1448,
        height: 1086,
        alt: "IndoWoven private-label leather wallet collection",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IndoWoven | Leather Wallet Manufacturer & Exporter from India",
    description:
      "Private-label leather wallets with custom branding, flexible MOQ and worldwide export support from India.",
    images: [
      "/images/wallets/group/ChatGPT Image Sep 8, 2026, 12_36_29 PM.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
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
  return (
    <html lang="en">
      <head>
        {/* Favicon and Manifest */}
        <link
          rel="icon"
          type="image/png"
          href="/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Meta */}
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#4a6741" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="msapplication-TileImage" content="/mstile-150x150.png" />
        <meta name="apple-mobile-web-app-title" content="IndoWoven" />

        {/* Structured Data (SEO schema) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "IndoWoven",
              description:
                "Indian manufacturer and exporter of private-label leather wallets for international B2B buyers.",
              url: "https://www.indowoven.in",
              logo: "https://www.indowoven.in/images/logo1.png",
              sameAs: [
                "https://www.linkedin.com/company/indowoven",
                "https://www.instagram.com/indowoven",
              ],
            }),
          }}
        />
      </head>

      <body className="flex flex-col min-h-screen antialiased text-gray-900">
        <Navbar />
        <main className="flex-grow pt-20 md:pt-24">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
