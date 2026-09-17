import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Arsenal",
    short_name: "AFC",
    description:
      "Arsenal fixtures, live scores, results, table, squad, and match updates.",

    start_url: "/",
    display: "standalone",
    orientation: "portrait",

    background_color: "#0A0A0A",
    theme_color: "#EF0107",

    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}