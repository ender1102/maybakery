import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { vi } from "@/lib/i18n/dictionaries/vi";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: vi.meta.description,
    lang: "vi",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf6ee",
    theme_color: "#4f9bd3",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
