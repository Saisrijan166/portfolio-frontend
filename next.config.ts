import type { NextConfig } from "next";

const assetBaseUrl = process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? "";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [];
const imageHostnames = new Set<string>();

if (assetBaseUrl) {
  try {
    const url = new URL(assetBaseUrl);
    imageHostnames.add(url.hostname);
    remotePatterns.push({
      protocol: url.protocol.replace(":", ""),
      hostname: url.hostname,
      pathname: `${url.pathname.replace(/\/+$/, "")}/**`,
    });
  } catch {
    // Ignore malformed env values and fall back to local public assets.
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,

  typescript: {
    // Local: strict
    // Vercel: do not fail build
    ignoreBuildErrors: process.env.VERCEL === "1",
  },

  eslint: {
    // Lint locally, not during CI build
    ignoreDuringBuilds: process.env.VERCEL === "1",
  },

  images: {
    domains: [...imageHostnames],
    remotePatterns,
  },
};

export default nextConfig;
