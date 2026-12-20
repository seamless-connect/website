import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Dev server only: let http://127.0.0.1:3000 load dev assets as well as localhost.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
