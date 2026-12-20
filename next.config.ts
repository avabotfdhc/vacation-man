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
    // Phone/tablet/desktop breakpoints for full-width images, and small sizes for cards and logos.
    deviceSizes: [640, 750, 828, 1080, 1280, 1440, 1600, 1920, 2400],
    imageSizes: [48, 64, 96, 128, 256, 384, 512],
    minimumCacheTTL: 2678400, // 31 days
    unoptimized: false,
    qualities: [60, 75],
  },
  poweredByHeader: false,
  async redirects() {
    return [
      // The "List with us" page was retired; send old links and bookmarks to Contact.
      { source: "/list-your-property", destination: "/contact", permanent: true },
      ...ALIASES.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `https://${PRIMARY}/:path*`,
      permanent: true,
    })),
    ];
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
        source: "/og/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
      {
        source: "/brand/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
    ];
  },
};

export default nextConfig;
