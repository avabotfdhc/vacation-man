import type { NextConfig } from "next";

// vacationmanllc.com and www.vacationmanllc.com are 308-redirected to https://thevacationman.com.
// The apex/www choice for thevacationman.com is left to Vercel's Domains settings only: an app-level
// www -> apex rule would loop forever if Vercel is set to send the apex to www.
const PRIMARY = "thevacationman.com";
const ALIASES = ["vacationmanllc.com", "www.vacationmanllc.com"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    qualities: [60, 75],
  },
  poweredByHeader: false,
  async redirects() {
    return ALIASES.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `https://${PRIMARY}/:path*`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/brand/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
    ];
  },
};

export default nextConfig;
