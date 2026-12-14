import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  outputFileTracingIncludes: {
    "/api/firstnotch-space": [
      "./.firstnotch-space-local/runtime/**/*",
    ],
    "/api/firstnotch-space/**": [
      "./.firstnotch-space-local/runtime/**/*",
    ],
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/firstnotchsolutions/image/upload/**",
      },
    ],
  },
};

export default nextConfig;