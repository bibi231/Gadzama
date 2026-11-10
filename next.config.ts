import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for DirectAdmin/Apache shared hosting: plain HTML/CSS/JS files.
  output: "export",
  images: {
    // No image server with a static export. Images are optimised at build time
    // by scripts/optimize-images.mjs and rendered through src/components/Img.tsx.
    unoptimized: true,
  },
  trailingSlash: true, // Generates /about/index.html instead of /about.html
};

export default nextConfig;
