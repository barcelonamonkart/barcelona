import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Christmas theme switch: set XMAS_VAR=true in the environment. It is exposed to
  // client components at build time under a private name (see lib/xmas.ts).
  env: {
    XMAS_ENABLED: process.env.XMAS_VAR ?? "",
  },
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
