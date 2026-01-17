/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  typescript: {
    // Local: strict
    // Vercel: do not fail build
    ignoreBuildErrors: process.env.VERCEL === '1',
  },

  eslint: {
    // Lint locally, not during CI build
    ignoreDuringBuilds: process.env.VERCEL === '1',
  },
};

module.exports = nextConfig;
