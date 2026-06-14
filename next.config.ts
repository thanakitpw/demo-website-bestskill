import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root (multiple lockfiles exist higher up the tree)
  turbopack: {
    root: __dirname,
  },
  images: {
    // Serve straight from the Unsplash CDN (URLs already carry w/q sizing).
    // Avoids Vercel's Image Optimization quota on the Hobby plan for this demo.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
