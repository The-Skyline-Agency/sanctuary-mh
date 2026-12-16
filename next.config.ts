import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [480, 768, 1080, 1440, 1800],
    imageSizes: [280, 384],
    minimumCacheTTL: 31536000,
  },
  poweredByHeader: false,
};

export default config;
