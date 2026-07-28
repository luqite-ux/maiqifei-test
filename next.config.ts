import type { NextConfig } from "next";
import { sanitizeAdminUrl } from "./lib/admin-session";

const adminUrl = sanitizeAdminUrl(process.env.NEXT_PUBLIC_ADMIN_URL);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.r2.dev",
      },
    ],
  },
  async rewrites() {
    if (!adminUrl) return [];
    return {
      afterFiles: [
        { source: "/admin", destination: `${adminUrl}/admin` },
        {
          source: "/admin/:path*",
          destination: `${adminUrl}/admin/:path*`,
        },
        {
          source: "/api/admin/:path*",
          destination: `${adminUrl}/api/admin/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
