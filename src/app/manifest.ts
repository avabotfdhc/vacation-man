import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ec",
    theme_color: "#0a6c91",
    icons: [
      { src: "/brand/logo.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
