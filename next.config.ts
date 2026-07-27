import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project (a stray lockfile in the home
  // directory otherwise makes Next infer the wrong root).
  turbopack: {
    root: __dirname,
  },
  images: {
    // Next 16 only allows qualities on this list (default `[75]`). 90 is here
    // for the logo: it's flat monochrome line art, and re-encoding crisp
    // letterforms at 75 leaves visible ringing on the edges.
    qualities: [75, 90],
  },
};

export default nextConfig;
