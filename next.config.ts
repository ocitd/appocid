import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [{
      hostname: "nextjs.org",
    },
    {hostname: "ik.imagekit.io"},
    {hostname: "riwaqalquran.com"},
  ]
  },
};

export default nextConfig;
