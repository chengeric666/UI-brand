import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'www.reuters.com',
      },
      {
        protocol: 'https',
        hostname: 'www.bloomberg.com',
      },
      {
        protocol: 'https',
        hostname: 'edition.cnn.com',
      },
      {
        protocol: 'https',
        hostname: 'www.bbc.com',
      },
      {
        protocol: 'https',
        hostname: 'techcrunch.com',
      },
      {
        protocol: 'https',
        hostname: 'www.theverge.com',
      },
      {
        protocol: 'https',
        hostname: 'www.wired.com',
      },
      {
        protocol: 'https',
        hostname: 'www.nytimes.com',
      },
      {
        protocol: 'https',
        hostname: 'www.wsj.com',
      },
      {
        protocol: 'https',
        hostname: 'www.cnbc.com',
      },
    ],
  },
};

export default nextConfig;
