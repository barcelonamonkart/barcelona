import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export is off: the form API route (/api/forms) needs a server.
  // output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
