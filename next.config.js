/** @type {import('next').NextConfig} */

// NEXT_EXPORT=1 -> hasilkan build statis murni di folder `out/`
// Tanpa env itu, berjalan normal sebagai server Next.js (untuk `yarn dev` / `yarn start`).
const isStaticExport = process.env.NEXT_EXPORT === '1';

const nextConfig = {
  reactStrictMode: true,
  ...(isStaticExport ? { output: 'export' } : {}),
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
