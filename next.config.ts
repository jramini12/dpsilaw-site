import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Pages move to the own domain. /api stays on dpsi-law.vercel.app because shipped
      // app versions call https://dpsi-law.vercel.app/api/generate and /api/speech.
      {
        source: "/:path((?!api/).*)",
        has: [{ type: "host", value: "dpsi-law.vercel.app" }],
        destination: "https://dpsilaw.com/:path",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.dpsilaw.com" }],
        destination: "https://dpsilaw.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
