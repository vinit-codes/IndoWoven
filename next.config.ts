import type { NextConfig } from "next";

const oldSocialImage =
  "/images/wallets/group/:legacyPrefix([A-Za-z]+)%20Image%20Sep%208%2C%202026%2C%2012_36_29%20PM.png";

const nextConfig: NextConfig = {
  // Keep route manifest generation in one process. Worker builds intermittently emitted a partial manifest.
  experimental: { webpackBuildWorker: false },
  images: {
    deviceSizes: [640, 750, 828, 960, 1080, 1200, 1440, 1920],
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 256, 320, 480],
  },
  async redirects() {
    // Public brand and social assets can still be referenced by earlier shares.
    return [
      {
        source: "/images/logo1.png",
        destination: "/images/indowoven-logo.png",
        permanent: true,
      },
      {
        source: "/images/cover.webp",
        destination: "/images/wallet-collection-display.webp",
        permanent: true,
      },
      ...[oldSocialImage, oldSocialImage.replaceAll("%2C", ",")].map(
        (source) => ({
          source,
          destination: "/images/wallets/bifold-wallet-collection-overhead.webp",
          permanent: true,
        }),
      ),
    ];
  },
  async headers() {
    if (
      process.env.SITE_INDEXABLE !== "0" &&
      process.env.VERCEL_ENV !== "preview"
    )
      return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
