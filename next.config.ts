import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Same employer listed twice under two spellings.
  redirects: async () => [{ source: "/mcdonald-s", destination: "/mcdonalds", permanent: true }],
};

export default nextConfig;
