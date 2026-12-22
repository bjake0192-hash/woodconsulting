import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Consolidate duplicate legacy /solutions pages onto the richer consultant pages.
  async redirects() {
    return [
      { source: "/solutions/iso-9001", destination: "/iso-9001-consultants", permanent: true },
      { source: "/solutions/iso-27001", destination: "/iso-27001-consultants", permanent: true },
      { source: "/solutions/chas", destination: "/chas-accreditation", permanent: true },
    ];
  },
  // Optimize bundle size
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
