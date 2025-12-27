/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone output for Node.js deployment
  output: 'standalone',
  // Enable image optimization
  images: {
    domains: [],
    unoptimized: false,
  },
  // Compression for better performance
  compress: true,
  // Production optimizations
  reactStrictMode: true,
}

module.exports = nextConfig
