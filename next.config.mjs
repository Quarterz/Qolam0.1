import path from "node:path";
import { fileURLToPath } from "node:url";
import withSerwistInit from "@serwist/next";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const withSerwist = withSerwistInit({
  swSrc: "src/sw/service-worker.ts",
  swDest: "public/sw.js",
  // Don't register the SW in dev — would cache stale Next dev assets.
  disable: process.env.NODE_ENV === "development",
  // Cache strategy is fully driven by service-worker.ts.
  cacheOnNavigation: true,
  reloadOnOnline: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  
  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  
  // Enable SWC minification for faster builds
  swcMinify: true,
  
  // Optimize images
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  },
  
  // Reduce bundle size
  experimental: {
    optimizePackageImports: ['react', 'react-dom'],
  },
  
  // Production optimizations
  poweredByHeader: false,
  compress: true,
};

export default withSerwist(nextConfig);
