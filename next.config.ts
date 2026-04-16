import type { NextConfig } from "next";

const assetBaseUrl = process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? "";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [];

if (assetBaseUrl) {
  try {
    const url = new URL(assetBaseUrl);
    remotePatterns.push({
      protocol: url.protocol.replace(":", "") as "http" | "https",
      hostname: url.hostname,
      pathname: `${url.pathname.replace(/\/+$/, "")}/**`,
    });
  } catch {
    // Ignore malformed env values and fall back to local public assets.
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  typescript: {
    // Local: strict
    // Vercel: do not fail build
    ignoreBuildErrors: process.env.VERCEL === "1",
  },

  images: {
    remotePatterns,
  },
};

export default nextConfig;
