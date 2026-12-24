import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // mapn est livré en TypeScript : Next le compile avec le projet
  transpilePackages: ["mapn"],
};

export default nextConfig;
